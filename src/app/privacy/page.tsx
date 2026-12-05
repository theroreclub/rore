import { storeMetadata } from "@/lib/store-metadata";
import { SITE_NAME } from "@/config/site";
import Link from "next/link";
import { SupportEmail } from "@/components/layout/BusinessContact";
import { business } from "@/config/business";

export const metadata = storeMetadata(`Privacy policy | ${SITE_NAME}`,
  `How ${SITE_NAME} handles your account, payment and delivery information.`, "/privacy");

export default function PrivacyPage() {
  return (
    <div className="privacy-page">
      <article aria-labelledby="privacy-title">
        <h1 id="privacy-title">Privacy policy</h1>
        <p>{SITE_NAME} uses the details you share with us to run your account, take payment and get your made-to-order merch to you.</p>

        <h2>Your account and shopping bag</h2>
        <p>When you register, we store your name, email address and a protected hash of your password. We use cookies to keep you signed in. While you shop as a guest, your browser stores your bag on your device. Clearing this site’s browser data removes the guest bag. When you sign in, we can save your bag with your account.</p>

        <h2>Payment, printing and delivery</h2>
        <p>Razorpay handles the payment details you enter at checkout. We keep your order total, payment reference and payment status so we can match your payment to your order.</p>
        <p>We share the items you ordered, your name, delivery address and contact details with Qikink so it can print, pack and arrange delivery. We use your email address and order details to send confirmations and tracking updates through Resend.</p>

        <h2>Your order records</h2>
        <p>We keep order and transaction records for order history, delivery queries, payment disputes and accounting. Removing a saved address from your account does not remove the delivery details attached to an order you already placed.</p>

        <h2>Your choices and requests</h2>
        <p>You can manage saved addresses in <Link href="/account">My account</Link> and view purchases in your <Link href="/account/orders">order history</Link>. To ask about information we hold about you, or to request a correction or deletion, {business.email ? <>email <SupportEmail /> from the address you used to shop</> : <Link href="/contact">contact customer support</Link>}. Include your order number if the request concerns a purchase.</p>
      </article>
    </div>
  );
}
