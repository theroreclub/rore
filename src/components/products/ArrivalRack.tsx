"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProductPrice } from "./ProductPrice";
import { WishlistHeart } from "./Wishlist";
import styles from "./ArrivalRack.module.css";

type Arrival = {
  id: string; slug: string; name: string; image: string; category: string;
  price: number; regularPrice?: number | null; stock: number;
};

export function ArrivalRack({ products }: { products: Arrival[] }) {
  const [selected, select] = useState(0);
  const item = products[selected] ?? products[0];
  if (!item) return <p>New arrivals will appear here as they drop.</p>;
  const step = (delta: number) => select((selected + delta + products.length) % products.length);
  return (
    <div className={styles.rack}>
      <div className={styles.stage} role="group" aria-label="Choose a piece from the rack">
        {products.map((product, index) => (
          <button type="button" key={product.id} onClick={() => select(index)}
            aria-label={product.name} aria-pressed={item.id === product.id}
            className={styles.print} style={{ "--offset": index - selected } as CSSProperties}>
            <Image src={product.image} alt="" fill sizes="(max-width: 600px) 48vw, 280px" />
          </button>
        ))}
      </div>
      <div className={styles.tag}>
        <div aria-live="polite" aria-atomic="true">
          <p>{item.category}</p>
          <h3><Link href={`/products/${item.slug}`}>{item.name}</Link></h3>
          <ProductPrice price={item.price} regularPrice={item.regularPrice} />
          {item.stock <= 0 && <p>Unavailable</p>}
        </div>
        <div className={styles.actions}>
          <Link href={`/products/${item.slug}`} className="store-text-link">View piece</Link>
          <WishlistHeart id={item.id} name={item.name} inline />
        </div>
        {products.length > 1 && <div className={styles.controls}>
          <button aria-label="Previous arrival" onClick={() => step(-1)}><ArrowLeft size={18} /></button>
          <span>{selected + 1} / {products.length}</span>
          <button aria-label="Next arrival" onClick={() => step(1)}><ArrowRight size={18} /></button>
        </div>}
      </div>
    </div>
  );
}
