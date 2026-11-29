import { storeMetadata } from "@/lib/store-metadata";
import { SITE_NAME } from "@/config/site";
import Link from "next/link";

export const metadata = storeMetadata(`Size guide | ${SITE_NAME}`,
  "How to measure a favourite garment and use the matching Qikink size chart.", "/size-guide");

export default function Page() {
  return (
    <div className="privacy-page"><article>
      <h1>Size guide</h1>
      <p>Choose a tee or hoodie that already fits the way you like. Lay it flat, smooth out the fabric and measure without stretching. Use the same units as the chart for the style you want.</p>
      <h2>Chest and length</h2>
      <p>Measure straight across from one underarm seam to the other. Double this width when the chart gives a full chest circumference. For length, measure from the highest point of the shoulder beside the neck down to the hem.</p>
      <h2>Find your garment chart</h2>
      <p>Open the size chart for your garment on Qikink. Then check the product page for the sizes offered in your chosen colour.</p>
      <ul className="my-3 list-disc space-y-2 pl-5">
        <li><a href="https://qikink.com/product/terry-oversized-t-shirt/">Terry oversized tee size chart</a></li>
        <li><a href="https://qikink.com/custom/t-shirts/acid-wash-oversized-t-shirt-uc61/">Acid wash oversized tee size chart</a></li>
        <li><a href="https://qikink.com/custom/hoodies/pullover-hoodie-uh83/">Pullover hoodie size chart</a></li>
      </ul>
      <p>Between sizes or shopping for a different style? <Link href="/contact">Contact us</Link> with the product name and your garment measurements before ordering.</p>
    </article></div>
  );
}
