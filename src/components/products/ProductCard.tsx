"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ProductPrice } from "./ProductPrice";
import { WishlistHeart } from "./Wishlist";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    regularPrice?: number | null;
    stock: number;
    images: string[];
    category?: { name: string; slug: string } | null;
  };
}

export function ProductCard({ product }: ProductCardProps) {
  const detailsId = useId();
  const [showDetails, setShowDetails] = useState(false);
  return (
    <article className="merch-card" data-details={showDetails}>
      <Link href={`/products/${product.slug}`} className="block h-full">
        <div className="merch-card-image">
          <Image
            src={product.images[0] || "/images/products/placeholder.svg"}
            alt=""
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover"
          />
          {product.stock <= 0 && <span className="merch-card-status">Unavailable</span>}
        </div>
        <div id={detailsId} className="merch-card-body">
          <h3>{product.name}</h3>
          <ProductPrice price={product.price} regularPrice={product.regularPrice} />
        </div>
      </Link>
      <button type="button" className="merch-details-toggle" aria-expanded={showDetails} aria-controls={detailsId}
        aria-label={`${showDetails ? "Hide" : "Show"} details for ${product.name}`}
        onClick={() => setShowDetails(value => !value)}>{showDetails ? "Hide" : "Details"}</button>
      <WishlistHeart id={product.id} name={product.name} />
    </article>
  );
}
