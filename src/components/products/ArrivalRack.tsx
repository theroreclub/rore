"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { WishlistHeart } from "./Wishlist";
import "./ArrivalRack.css";

type Arrival = {
  id: string; slug: string; name: string; image: string; category: string;
  stock: number;
};

const garmentImages = new Set(["63901054", "63916648", "64564198", "64564474"]);

function arrivalImage(image: string) {
  const id = /^\/images\/products\/qikink-(\d+)\.webp$/.exec(image)?.[1];
  return id && garmentImages.has(id) ? `/images/rack/${id}.webp` : image;
}

export function ArrivalRack({ products }: { products: Arrival[] }) {
  const [{ selected, previous, direction }, select] = useState({ selected: 0, previous: -1, direction: 1 });
  const touch = useRef<{ x: number; y: number } | null>(null);
  const item = products[selected] ?? products[0];
  if (!item) return <p>New arrivals will appear here as they drop.</p>;
  const count = products.length;
  const step = (direction: number) => select(current => ({
    previous: current.selected, selected: (current.selected + direction + count) % count, direction,
  }));

  return <div className="arrival-showcase" data-direction={direction}>
    <div className="arrival-slide store-shell">
      <div className="arrival-object" role="group" aria-label="New arrival carousel"
        onTouchStart={event => {
          const point = event.touches[0];
          touch.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
        }}
        onTouchCancel={() => { touch.current = null; }}
        onTouchEnd={event => {
          const start = touch.current;
          touch.current = null;
          if (!start) return;
          const point = event.changedTouches[0];
          const dx = point.clientX - start.x;
          if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(point.clientY - start.y) * 1.5) step(dx < 0 ? 1 : -1);
        }}>
        {products.map((piece, index) => (
          <Image key={piece.id} src={arrivalImage(piece.image)} alt={index === selected ? piece.name : ""}
            data-slide={index === selected ? (previous < 0 ? "initial" : "enter") : index === previous ? "exit" : "hidden"}
            fill sizes="(max-width:767px) calc(100vw - 32px), (max-width:1200px) 58vw, 740px" />
        ))}
      </div>
      <div className="arrival-info">
        <div key={item.id} className="arrival-copy">
          <p className="arrival-category">{item.category}</p>
          <h3><Link href={`/products/${item.slug}`}>{item.name}</Link></h3>
          {item.stock <= 0 && <p>Unavailable</p>}
        </div>
        <div className="arrival-actions">
          {item.stock > 0 && <Link href={`/products/${item.slug}?intent=buy#purchase-options`} className="arrival-buy">Buy now</Link>}
          <WishlistHeart id={item.id} name={item.name} inline />
        </div>
        {count > 1 && <div className="arrival-paging">
          <button aria-label="Previous arrival" onClick={() => step(-1)}><ArrowLeft size={18} /></button>
          <span aria-hidden="true">{String(selected + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
          <button aria-label="Next arrival" onClick={() => step(1)}><ArrowRight size={18} /></button>
          <span className="sr-only" aria-live="polite">{item.name}</span>
        </div>}
      </div>
    </div>
  </div>;
}
