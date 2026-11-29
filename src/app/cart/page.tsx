import { deliveryEstimate, freeShippingThreshold } from "@/config/shipping-settings";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ShoppingBag from "./ShoppingBag";

export default function CartPage() {
  return (
    <div className="shop-page max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-6 border-b border-shop-rule mb-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-black text-shop-ink uppercase tracking-tight mt-1">
            Shopping bag
          </h1>
        </div>

        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-shop-muted hover:text-shop-ink transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Continue Shopping
        </Link>
      </div>

      <ShoppingBag threshold={freeShippingThreshold} deliveryEstimate={deliveryEstimate} />
    </div>
  );
}
