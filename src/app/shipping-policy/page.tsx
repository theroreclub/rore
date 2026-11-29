import { storeMetadata } from "@/lib/store-metadata";
import { SITE_NAME } from "@/config/site";
import Link from "next/link";
import { deliveryEstimate } from "@/config/shipping-settings";

export const metadata = storeMetadata(`Shipping policy | ${SITE_NAME}`,
  "Production, delivery estimates and tracking for orders within India.", "/shipping-policy");

export default function Page() {
  return (
    <div className="privacy-page"><article>
      <h1>Shipping policy</h1>
      <h2>Production and delivery in India</h2>
      <p>Your order goes to Qikink for printing and packing before it is handed to the courier. Estimated time from payment to delivery is {deliveryEstimate}. Transit can vary by PIN code. Check your full address, six-digit PIN code and contact number before payment.</p>
      <h2>Shipping charges</h2>
      <p>Check the shipping charge and final amount at checkout before paying.</p>
      <h2>Track a parcel</h2>
      <p>Check your dispatch email and <Link href="/account/orders">order history</Link> for updates. If the delivery estimate has passed or your address needs correcting, <Link href="/contact">contact us</Link> with your order number and PIN code.</p>
    </article></div>
  );
}
