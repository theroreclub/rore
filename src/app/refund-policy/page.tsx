import { storeMetadata } from "@/lib/store-metadata";
import { SITE_NAME } from "@/config/site";
import Link from "next/link";

export const metadata = storeMetadata(`Returns, exchanges & refunds | ${SITE_NAME}`,
  "How to request a cancellation, exchange or refund for a made-to-order purchase.", "/refund-policy");

export default function Page() {
  return (
    <div className="privacy-page"><article>
      <h1>Returns, exchanges &amp; refunds</h1>
      <h2>Cancel or change an order</h2>
      <p>If you ordered the wrong size, colour or item, <Link href="/contact">contact us</Link> straight away with your order number and the change you need. We’ll check whether production has started and confirm what can still be changed.</p>
      <h2>Damaged, defective or incorrect items</h2>
      <p>If an item arrives damaged, has a print defect, differs from the description or is the wrong item or size, contact us with your order number and a description of the problem. Photos can help identify the issue. You can request a replacement or a refund. Please contact us for return instructions before sending the item anywhere.</p>
      <h2>Fit and change of mind</h2>
      <p>If the size delivered matches your order but you prefer a different fit, tell us the size you received and the one you would like. As each item is printed for your order, please check with us about exchange eligibility and any costs before posting it back. Our <Link href="/size-guide">size guide</Link> can help you compare fits before ordering.</p>
      <h2>Following up on a refund</h2>
      <p>Keep your payment reference. Ask us for the refund status, amount and reference if the credit has not appeared. This policy preserves your rights under Indian consumer law, including for goods that are defective or materially different from what you ordered.</p>
    </article></div>
  );
}
