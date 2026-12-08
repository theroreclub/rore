"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { WishlistHeart } from "./Wishlist";
import "./ArrivalRack.css";
import { garmentImage, modelMockup } from "@/lib/garment-image";

type Arrival = {
  id: string; slug: string; name: string; image: string; category: string;
  stock: number;
};
export function ArrivalRack({ products }: { products: Arrival[] }) {
  const [selected, select] = useState(0);
  const [view, setView] = useState<"model" | "product">("model");
  const touch = useRef<{ x: number; y: number } | null>(null);
  const item = products[selected] ?? products[0];
  if (!item) return <p>New arrivals will appear here as they drop.</p>;
  const count = products.length;
  const active = products.indexOf(item);
  const hasMockup = Boolean(modelMockup(item.image));
  const onModel = view === "model" && hasMockup;
  const step = (direction: number) => select(current => (current + direction + count) % count);

  return <div className="arrival-showcase">
    <div className="arrival-slide store-shell">
      <div className="arrival-object" data-view={onModel ? "model" : "product"} role="group" aria-label="New arrival carousel"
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
        {products.map((piece, index) => {
          const offset = (index - active + count) % count;
          const position = offset === 0 ? "current" : offset === 1 ? "next" : offset === count - 1 ? "previous" : "away";
          const neighbor = onModel && (position === "next" || position === "previous");
          const model = onModel ? modelMockup(piece.image) : null;
          return <div key={piece.id} className="arrival-look" data-position={position}>
            {(onModel || position === "current") && <Image
              src={model || garmentImage(piece.image)} alt={position === "current" ? `${piece.name}${model ? " on a model" : ""}` : ""}
              fill sizes={onModel ? "(max-width:767px) 50vw, 350px" : "(max-width:767px) 95vw, 680px"} />}
            {neighbor && <button type="button" className="arrival-look-select" aria-label={`Show ${piece.name}`} onClick={() => select(index)} />}
          </div>;
        })}
      </div>
      <div className="arrival-info">
        <div key={item.id} className="arrival-copy">
          <p className="arrival-category">{item.category}</p>
          <h3><Link href={`/products/${item.slug}`}>{item.name}</Link></h3>
          {item.stock <= 0 && <p>Unavailable</p>}
        </div>
        {hasMockup && <div className="arrival-views" role="group" aria-label="Product view">
          <button type="button" aria-pressed={onModel} onClick={() => setView("model")}>On model</button>
          <button type="button" aria-pressed={!onModel} onClick={() => setView("product")}>Product only</button>
        </div>}
        <div className="arrival-actions">
          {item.stock > 0 && <Link href={`/products/${item.slug}?intent=buy#purchase-options`} className="arrival-buy">Buy now</Link>}
          <WishlistHeart id={item.id} name={item.name} inline />
        </div>
        {count > 1 && <div className="arrival-paging">
          <button aria-label="Previous arrival" onClick={() => step(-1)}><ArrowLeft size={18} /></button>
          <span aria-hidden="true">{String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
          <button aria-label="Next arrival" onClick={() => step(1)}><ArrowRight size={18} /></button>
          <span className="sr-only" aria-live="polite">{item.name}</span>
        </div>}
      </div>
    </div>
  </div>;
}
