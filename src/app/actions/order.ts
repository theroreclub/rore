"use server";

import { randomBytes } from "node:crypto";
import type { Prisma } from "@prisma/client";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { freeShippingThreshold } from "@/config/shipping-settings";
import { calculateShippingFee } from "@/config/shipping";
import { paymentGateway } from "@/lib/payments/razorpay";
import { confirmCapturedPayment } from "@/lib/payments/confirm-order";
import { getQikinkConfig } from "@/lib/qikink/client";
import { parseQikinkAddress } from "@/lib/qikink/fulfillment";
import { getCartItemLimit, getVariants } from "@/lib/validations/variants";

export async function createPendingOrder(addressId: string) {
  try {
    const session = await auth();
    if (!session?.user?.id) return { success: false, error: "Please sign in to proceed with checkout." };
    const userId = session.user.id;
    const qikink = getQikinkConfig();
    const keyId = paymentGateway.getKeyId();
    if (!qikink || !keyId || (qikink.environment === "live") !== keyId.startsWith("rzp_live_")) {
      return { success: false, error: "Checkout is currently unavailable." };
    }

    const [address, cartItems] = await Promise.all([
      prisma.address.findFirst({ where: { id: addressId, userId } }),
      prisma.cartItem.findMany({ where: { userId }, include: { product: true }, orderBy: { id: "asc" } }),
    ]);
    if (!address) return { success: false, error: "Select a delivery address." };
    if (!cartItems.length) return { success: false, error: "Your bag is empty." };

    const shipping = parseQikinkAddress({
      ...address,
      email: session.user.email,
      country: address.country.trim().toUpperCase(),
      phone: address.phone?.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, ""),
    });
    if (!shipping.success) {
      return { success: false, error: "Enter an Indian shipping address with a 6-digit PIN code and a valid Indian mobile number." };
    }

    const orderItems: Prisma.OrderItemUncheckedCreateWithoutOrderInput[] = [];
    for (const { product, quantity, id, variant } of cartItems) {
      const option = getVariants(product.qikinkVariants).find(({ label }) => label === variant);
      if (!product.isActive || !option || quantity < 1 || quantity > getCartItemLimit(product, variant)) {
        return { success: false, error: `Update your bag. “${product.name}” has an option or quantity that’s unavailable.` };
      }
      if (option.environment && option.environment !== qikink.environment) {
        return { success: false, error: `“${product.name}” belongs to the ${option.environment} catalog. Checkout is running in ${qikink.environment} mode.` };
      }
      orderItems.push({ productId: product.id, cartItemId: id, variant, quantity, priceAtPurchase: product.price, qikinkSku: option.sku });
    }
    const subtotal = orderItems.reduce((sum, item) => sum + item.priceAtPurchase * item.quantity, 0);
    const total = subtotal + calculateShippingFee(subtotal, freeShippingThreshold);
    const snapshot = { userId, total, shippingAddress: JSON.stringify(shipping.data), qikinkEnvironment: qikink.environment };
    const { order, reused } = await prisma.$transaction(async tx => {
      // Serialize checkout starts for this customer, including simultaneous requests from different tabs.
      const locked = await tx.$queryRaw<{ id: string; updatedAt: Date }[]>`
        SELECT id, "updatedAt" FROM "CartItem" WHERE "userId" = ${userId} ORDER BY id FOR UPDATE
      `;
      if (locked.length !== cartItems.length || locked.some((row, index) =>
        row.id !== cartItems[index].id || row.updatedAt.getTime() !== cartItems[index].updatedAt.getTime())) {
        throw new Error("The bag changed during checkout.");
      }
      const pending = await tx.order.findMany({
        where: { ...snapshot, status: "PENDING", paymentId: null, orderItems: { some: { cartItemId: orderItems[0].cartItemId } } },
        orderBy: { createdAt: "desc" },
        select: { id: true, razorpayOrderId: true, orderItems: { orderBy: { cartItemId: "asc" } } },
      });
      const existing = pending.find(candidate => candidate.orderItems.length === orderItems.length &&
        candidate.orderItems.every((saved, index) => {
          const item = orderItems[index];
          return saved.cartItemId === item.cartItemId && saved.productId === item.productId &&
            saved.variant === item.variant && saved.quantity === item.quantity &&
            saved.priceAtPurchase === item.priceAtPurchase && saved.qikinkSku === item.qikinkSku;
        }));
      if (existing) return { order: existing, reused: true };
      const created = await tx.order.create({
        data: { ...snapshot, qikinkNumber: `r${randomBytes(7).toString("hex")}`, orderItems: { create: orderItems } },
        select: { id: true, razorpayOrderId: true },
      });
      return { order: created, reused: false };
    });

    let razorpayOrderId = order.razorpayOrderId;
    if (!razorpayOrderId) {
      const gatewayOrder = await paymentGateway.ensureOrder({
        amount: total, currency: "INR", receipt: order.id, notes: { orderId: order.id },
      }, reused);
      razorpayOrderId = gatewayOrder.orderId;
      await prisma.order.update({ where: { id: order.id }, data: { razorpayOrderId } });
    }

    return {
      success: true, orderId: order.id, razorpayOrderId,
      amount: total, currency: "INR", keyId,
      userEmail: shipping.data.email, userName: shipping.data.fullName, userPhone: shipping.data.phone,
    };
  } catch {
    return { success: false, error: "Could not start checkout. Please try again." };
  }
}

export async function verifyAndConfirmPayment(params: {
  orderId: string;
  razorpayPaymentId: string;
  razorpayOrderId: string;
  razorpaySignature: string;
}) {
  try {
    const session = await auth();
    if (!session?.user?.id) return { success: false, error: "Unauthorized" };

    const order = await prisma.order.findFirst({
      where: { id: params.orderId, userId: session.user.id },
      select: { id: true, razorpayOrderId: true, paymentId: true },
    });
    if (!order?.razorpayOrderId || order.razorpayOrderId !== params.razorpayOrderId ||
      !paymentGateway.verifyPaymentSignature({
        orderId: order.razorpayOrderId,
        paymentId: params.razorpayPaymentId,
        signature: params.razorpaySignature,
      })) {
      return { success: false, error: "Payment verification failed." };
    }
    if (order.paymentId === params.razorpayPaymentId) return { success: true, orderId: order.id };

    const payment = await paymentGateway.fetchPayment(params.razorpayPaymentId);
    if (payment.id !== params.razorpayPaymentId || payment.order_id !== order.razorpayOrderId) {
      return { success: false, error: "Payment verification failed." };
    }

    const confirmed = await confirmCapturedPayment(order.id, { ...payment, order_id: order.razorpayOrderId });
    return confirmed
      ? { success: true, orderId: order.id }
      : { success: true, pending: true, orderId: order.id };
  } catch {
    return { success: false, error: "Payment verification is delayed. Check your order history before paying again." };
  }
}
