import { storeMetadata } from "@/lib/store-metadata";
import { SITE_NAME } from "@/config/site";
import Link from "next/link";

export const metadata = storeMetadata(`Frequently asked questions | ${SITE_NAME}`,
  "Answers about made-to-order merchandise, sizes, shipping and order changes.", "/faq");

export default function Page() {
  return (
    <div className="privacy-page"><article>
      <h1>Frequently asked questions</h1>
      <h2>What does printed to order mean?</h2>
      <p>Qikink prints your chosen design after you order it. The <Link href="/shipping-policy">delivery estimate</Link> includes production and courier transit.</p>
      <h2>Why do sizes change when I select a colour?</h2>
      <p>Each colour has its own available sizes. Choose the colour first, then select an available size. Compare your measurements in the <Link href="/size-guide">size guide</Link>.</p>
      <h2>Where is my order?</h2>
      <p>Open <Link href="/account/orders">order history</Link> or check your dispatch email. If you need help, send your order number to <Link href="/contact">customer support</Link>.</p>
      <h2>Can I change my order or report a problem?</h2>
      <p>Contact us as soon as possible if you need a change or received the wrong item. The <Link href="/refund-policy">returns and refunds policy</Link> explains what to include.</p>
    </article></div>
  );
}
