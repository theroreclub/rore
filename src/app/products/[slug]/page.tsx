import { SITE_NAME } from "@/config/site";
import { storeMetadata, storeOrigin } from "@/lib/store-metadata";
import { cache } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { publicProducts } from "@/lib/public-catalog";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ProductBuyingPanel } from "@/components/products/ProductBuyingPanel";
import { ProductAccordions } from "@/components/products/ProductAccordions";
import { ProductGrid } from "@/components/products/ProductGrid";

import { Truck } from "lucide-react";
import { freeShippingThreshold, dispatchEstimate } from "@/config/shipping-settings";
import { STANDARD_SHIPPING_FEE } from "@/config/shipping";
import { formatPrice } from "@/lib/utils";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

const getProduct = cache(async (slug: string) => {
  return (await publicProducts()).find(product => product.slug === slug);
});

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();
  return storeMetadata(`${product.name} | ${SITE_NAME}`,
    product.description.trim().slice(0, 160) || `Shop ${product.name} from the ${product.category.name} collection.`,
    `/products/${product.slug}`, product.images[0]);
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();
  const preview = !process.env.DATABASE_URL;
  const { id, name, description, price, regularPrice, stock, images, category, options } = product;
  const liveCatalogInSandbox = process.env.QIKINK_MODE === "sandbox" && product.liveVariants;
  const url = new URL(`/products/${slug}`, storeOrigin).href;
  const structuredData = {
    "@context": "https://schema.org", "@type": "Product",
    name, description, url, image: images.map(image => new URL(image, storeOrigin).href),
    brand: { "@type": "Brand", name: SITE_NAME },
    offers: { "@type": "Offer", url, priceCurrency: "INR", price: (price / 100).toFixed(2),
      availability: stock > 0 && !preview && !liveCatalogInSandbox ? "https://schema.org/InStock" : "https://schema.org/OutOfStock" },
  };
  const others = (await publicProducts()).filter(item => item.id !== id);
  const related = others.filter(item => item.category.slug === category.slug)
    .concat(others.filter(item => item.category.slug !== category.slug)).slice(0, 4);

  return (
    <div className="shop-page store-shell space-y-10 py-8 pb-16 sm:py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm">
        <Link href="/products" className="store-text-link">All merch</Link><span aria-hidden="true">/</span>
        <Link href={`/products?category=${category.slug}`} className="store-text-link">{category.name}</Link>
      </nav>
      <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <ProductGallery images={product.images} name={product.name} />
        <div>
          <ProductBuyingPanel key={id} product={{ id, slug, name, description, price, regularPrice, stock, images, category }} options={options} preview={preview} />
          {liveCatalogInSandbox && <p className="mt-4 text-sm text-shop-ink">You can save this item to your bag. Checkout opens when the store goes live.</p>}
          <div className="mt-4 space-y-2 border-t pt-5 text-sm text-shop-ink">
            <p className="flex items-center gap-2"><Truck aria-hidden="true" className="size-5 text-shop-wine" />Printed to order · ships in {dispatchEstimate}</p>
            <p>{freeShippingThreshold ? `${formatPrice(STANDARD_SHIPPING_FEE)} shipping below ${formatPrice(freeShippingThreshold)}. Free shipping at ${formatPrice(freeShippingThreshold)} and above.` : "Free shipping on all orders."}</p>
            <Link href="/size-guide" className="store-text-link">Size guide</Link>
          </div>
          <ProductAccordions fabric={product.fabric} gsm={product.gsm} fit={product.fit} washCare={product.washCare} />
        </div>
      </div>
      {related.length > 0 && (
        <section className="space-y-5 border-t pt-8">
          <h2 className="display-type text-4xl uppercase">More to explore</h2>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}
