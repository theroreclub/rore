import { storeMetadata } from "@/lib/store-metadata";
import { SITE_NAME } from "@/config/site";
import Link from "next/link";
import { business } from "@/config/business";

export const metadata = storeMetadata(`Terms of sale | ${SITE_NAME}`,
  `Ordering, payment and your rights when shopping with ${SITE_NAME}.`, "/terms");

export default function Page() {
  return (
    <div className="privacy-page"><article>
      <h1>Terms of sale</h1>
      {business.name && <p>{SITE_NAME} is operated by {business.name}.</p>}
      {business.address && <p>Business address: {business.address}</p>}
      {business.gstin && <p>GST registration: {business.gstin}</p>}
      <h2>Placing an order</h2>
      <p>Each design is printed to order. Check the colour, size, quantity, delivery PIN code and final total before paying. Prices are in Indian rupees. Razorpay processes your payment and Qikink handles production and fulfilment.</p>
      <h2>Questions about a purchase</h2>
      <p>Find delivery estimates in our <Link href="/shipping-policy">shipping policy</Link> and cancellation, exchange and refund information in our <Link href="/refund-policy">returns policy</Link>. For help with a payment or an order, <Link href="/contact">contact us</Link> with the order reference.</p>
      <h2>Consumer rights</h2>
      <p>Your rights under applicable Indian consumer law continue to apply. You can <Link href="/contact">raise a grievance</Link> or consult the Department of Consumer Affairs. <a href="https://consumeraffairs.gov.in/pages/consumer-protection-acts">Consumer protection legislation</a>.</p>
    </article></div>
  );
}
