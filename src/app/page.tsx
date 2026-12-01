import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { ArrivalRack } from "@/components/products/ArrivalRack";
import { Suspense } from "react";
import { publicProducts } from "@/lib/public-catalog";
import { featuredSlugs } from "@/lib/preview-catalog";

import { topwearStyle, topwearStyles } from "@/config/topwear";
import { categoryLabel } from "@/config/categories";
import { SITE_NAME } from "@/config/site";
import { storeMetadata } from "@/lib/store-metadata";

export const metadata = storeMetadata(`${SITE_NAME} | Anime Merch & Streetwear`,
  "Shop anime-inspired graphic tees, hoodies and fandom accessories. Made to order and shipped across India.", "/");

const collections = [
  { slug: "anime-oversized", image: "/images/products/shibuya-ghost-tee.webp" },
  { slug: "streetwear", image: "/images/products/hollow-mask-acid-wash-tee.webp" },
  { slug: "accessories", image: "/images/products/kanji-distressed-cap.webp" },
  { slug: "fandom", image: "/images/products/arcade-night-tee.webp" },
];

async function FeaturedProducts() {
  await connection();
  const products = (await publicProducts()).slice(0, 16);
  const rank = (slug: string) => {
    const index = featuredSlugs.indexOf(slug);
    return index < 0 ? featuredSlugs.length : index;
  };
  const featured = products
    .sort((a, b) => b.stock - a.stock || rank(a.slug) - rank(b.slug))
    .slice(0, 4);
  return <ArrivalRack products={featured.map(({ id, slug, name, stock, images, category }) => ({
    id, slug, name, stock,
    image: images[0] || "/images/products/placeholder.svg",
    category: category ? categoryLabel(category.slug, category.name) : "New arrivals",
  }))} />;
}

async function Topwear() {
  await connection();
  const products = (await publicProducts()).map(product => ({ product, style: topwearStyle(product) }));
  const groups = topwearStyles.flatMap(style => {
    const pieces = products.filter(item => item.style === style.slug);
    return pieces.length ? [{ ...style, count: pieces.length, image: pieces[0].product.images[0] }] : [];
  });
  if (!groups.length) return null;
  return <section id="topwear" className="store-shell store-section" aria-labelledby="topwear-title">
    <div className="store-section-heading"><h2 id="topwear-title" className="display-type">Topwear</h2></div>
    <div className="grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4">
      {groups.map(group => <Link key={group.slug} href={`/products?topwear=${group.slug}`} className="group block">
        <div className="relative aspect-square overflow-hidden bg-[#f2eee8]">
          <Image src={group.image || "/images/products/placeholder.svg"} alt="" fill
            sizes="(max-width:1023px) 46vw, 24vw" className="object-contain transition-transform group-hover:scale-[1.03] motion-reduce:transition-none" />
        </div>
        <h3 className="mt-3 font-bold">{group.label}</h3>
        <span className="text-sm text-shop-muted">{group.count} {group.count === 1 ? "piece" : "pieces"}</span>
      </Link>)}
    </div>
  </section>;
}

export default function HomePage() {

  return (
    <div className="store-home">
      <section className="drop-hero" aria-labelledby="drop-title">
        <Image
          src="/images/off-the-page.webp"
          alt="The charcoal Shibuya Ghost tee laid over ink proofs on a wooden print bench"
          fill
          preload
          sizes="100vw"
          className="drop-hero-image"
        />
        <div className="drop-hero-shade" />
        <div className="store-shell drop-hero-content">
          <h1 id="drop-title" className="display-type">Off the<br /> <em>page.</em></h1>
          <p className="drop-intro">Washed graphic tees, oversized hoodies and everyday accessories.</p>
          <div className="drop-actions">
            <Link href="/products" className="drop-button drop-button-primary">Shop the drop</Link>
            <Link href="#collections" className="drop-button drop-button-outline">Explore collections</Link>
          </div>
        </div>
      </section>

      <section id="featured-drops" className="store-section">
        <div className="store-shell store-section-heading">
          <h2 className="display-type">New arrivals</h2>
          <Link href="/products" className="store-text-link">View all merch</Link>
        </div>
        <Suspense fallback={<div className="min-h-48" aria-label="Loading new arrivals" />}><FeaturedProducts /></Suspense>
      </section>

      <Suspense fallback={null}><Topwear /></Suspense>

      <section id="collections" className="store-shell store-section collections-section">
        <div className="store-section-heading">
          <h2 className="display-type">The collections</h2>
        </div>
        <div className="collection-grid">
          {collections.map((collection) => (
            <Link key={collection.slug} href={`/products?category=${collection.slug}`} className="collection-tile">
              <Image src={collection.image} alt="" fill sizes="(max-width: 640px) 100vw, 33vw" />
              <h3 className="display-type">{categoryLabel(collection.slug, collection.slug)}</h3>
            </Link>
          ))}
        </div>
      </section>
      <section className="store-shell store-section border-t" aria-labelledby="club-story">
        <div className="store-section-heading"><h2 id="club-story">About {SITE_NAME}</h2></div>
        <p className="max-w-2xl text-lg leading-relaxed">Some stories follow you long after the credits roll. A jersey number, a spider emblem, a symbol on a sleeve. Another fan can spot it from across the street.</p>
        <p className="mt-4 max-w-2xl leading-relaxed">That little moment of recognition is the idea behind {SITE_NAME}. We bring those references into everyday tees, hoodies and accessories. You pick the piece that means something to you, and we print it to order.</p>
      </section>
    </div>
  );
}
