"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function saveReview(productId: string, previous: string, form: FormData) {
  const userId = (await auth())?.user?.id;
  if (!userId) return "Sign in to review your purchase.";
  const rating = Number(form.get("rating"));
  const body = String(form.get("body") ?? "").trim();
  if (!Number.isInteger(rating) || rating < 1 || rating > 5 || !body || body.length > 1500)
    return "Choose a rating and write a review of up to 1,500 characters.";
  const purchase = await prisma.orderItem.findFirst({
    where: { productId, order: { userId, status: { in: ["PAID", "SHIPPED", "DELIVERED"] } }, product: { isActive: true } },
    select: { product: { select: { slug: true } } },
  });
  if (!purchase) return "You can review this item after purchasing it.";
  await prisma.$executeRaw`INSERT INTO rore_private.product_review (product_id,user_id,rating,body)
    VALUES (${productId},${userId},${rating}::smallint,${body})
    ON CONFLICT (product_id,user_id) DO UPDATE SET rating=EXCLUDED.rating, body=EXCLUDED.body, updated_at=now()`;
  revalidatePath(`/products/${purchase.product.slug}`);
  return "Your review has been saved.";
}
