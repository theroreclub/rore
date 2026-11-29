import { storeMetadata } from "@/lib/store-metadata";
import { SITE_NAME } from "@/config/site";
import Link from "next/link";

export const metadata = storeMetadata(`About | ${SITE_NAME}`,
  "Anime and fandom merchandise printed to order for customers in India.", "/about");

export default function Page() {
  return (
    <div className="privacy-page"><article>
      <h1>About {SITE_NAME}</h1>
      <p>{SITE_NAME} sells anime and fandom streetwear and accessories in India. Pick a graphic, choose your colour and size, and Qikink prints and packs the piece for your order.</p>
      <h2>Shopping with us</h2>
      <p><Link href="/products">Browse the collection</Link> or use our <Link href="/size-guide">size guide</Link> to compare styles. Have a question about a design or an order? <Link href="/contact">Get in touch</Link>.</p>
    </article></div>
  );
}
