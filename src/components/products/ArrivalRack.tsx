"use client";

import { createElement, useEffect, useRef, useState } from "react";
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

function garmentAsset(image: string) {
  const id = /^\/images\/products\/qikink-(\d+)\.webp$/.exec(image)?.[1];
  return id && garmentImages.has(id) ? `/images/rack/${id}` : null;
}

function GarmentModel({ asset, name }: { asset: string; name: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const node = host.current;
    if (!node) return;
    let mounted = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      import("@google/model-viewer").then(() => {
        if (mounted) setReady(true);
      }).catch(() => {});
    });
    observer.observe(node);
    return () => { mounted = false; observer.disconnect(); };
  }, []);
  const poster = <Image src={asset + ".webp"} alt={name} fill sizes="(max-width:650px) 60vw, (max-width:1200px) 58vw, 740px" />;
  return <div ref={host} className="rack-model">
    {ready ? createElement("model-viewer", {
      src: asset + ".glb", alt: name + ", drag to turn", "camera-controls": true,
      "disable-zoom": true, "disable-pan": true, "interaction-prompt": "none",
      "camera-orbit": "-12deg 88deg 94%", "min-camera-orbit": "-65deg 75deg 94%",
      "max-camera-orbit": "65deg 100deg 94%", "shadow-intensity": "0", exposure: "1.12",
    }, <span slot="poster" className="rack-poster">{poster}</span>) : poster}
  </div>;
}

export function ArrivalRack({ products }: { products: Arrival[] }) {
  const [selected, select] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const item = products[selected] ?? products[0];
  if (!item) return <p>New arrivals will appear here as they drop.</p>;
  const count = products.length;
  const step = (direction: number) => select(index => (index + direction + count) % count);

  return <div className="arrival-showcase">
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
        {products.map((product, index) => {
          const distance = (index - selected + count) % count;
          const position = distance === 0 ? "front" : distance === 1 ? "right" : distance === count - 1 ? "left" : "back";
          const asset = garmentAsset(product.image);
          return <div key={product.id} className="arrival-card" data-position={position} inert={position === "back"}>
            {asset && position === "front" ? <GarmentModel asset={asset} name={product.name} /> :
              <Image src={asset ? asset + ".webp" : product.image} alt={position === "front" ? product.name : ""}
                fill sizes="(max-width:650px) 50vw, 550px" />}
            {(position === "left" || position === "right") && <button type="button"
              aria-label={`Show ${product.name}`} onClick={() => select(index)} />}
          </div>;
        })}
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
