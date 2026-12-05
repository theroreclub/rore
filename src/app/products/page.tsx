import { topwearStyle, topwearStyles } from "@/config/topwear";
import { SITE_NAME } from "@/config/site";
import { storeMetadata } from "@/lib/store-metadata";
import { catalogTag, publicProducts, publicCategories } from "@/lib/public-catalog";
import { cacheLife, cacheTag } from "next/cache";
import { Suspense } from "react";
import { productSearchParamsSchema } from "@/lib/validations/product";
import { ProductGrid } from "@/components/products/ProductGrid";
import { WishlistGrid } from "@/components/products/WishlistGrid";
import { ProductFilter } from "@/components/products/ProductFilter";

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export async function generateMetadata({ searchParams }: PageProps) {
  const params = await searchParams;
  if (params.wishlist === "1") return { title: `Wishlist | ${SITE_NAME}`, description: "Find the merch you’ve saved to your wishlist.", robots: { index: false } };
  const category = typeof params.category === "string"
    ? (await publicCategories()).find(item => item.slug === params.category) : undefined;
  const style = topwearStyles.find(item => item.slug === params.topwear);
  const name = style?.label || category?.name || (params.search ? "Search merch" : "All merch");
  const description = category
    ? `Browse the ${category.name} collection from ${SITE_NAME}. Explore designs, colours and sizes printed to order in India.`
    : `Browse anime tees, fandom hoodies, and accessories. Filter the ${SITE_NAME} collection by category or price.`;
  return { ...storeMetadata(`${name} | ${SITE_NAME}`, description,
    style ? `/products?topwear=${style.slug}` : category ? `/products?category=${encodeURIComponent(category.slug)}` : "/products"),
    ...(params.search ? { robots: { index: false } } : {}),
  };
}

export default async function ProductsPage({ searchParams }: PageProps) {
  const rawParams = await searchParams;
  if (!["wishlist", "category", "search", "sort", "topwear"].some(key => rawParams[key])) {
    return <AllMerch />;
  }
  return <CatalogListing params={rawParams} />;
}

async function AllMerch() {
  "use cache";
  cacheLife("minutes");
  cacheTag(catalogTag);
  return <CatalogListing params={{}} />;
}

async function CatalogListing({ params: rawParams }: { params: Awaited<PageProps["searchParams"]> }) {
  // Validate parameters with Zod on the server
  const parsedParams = productSearchParamsSchema.safeParse({
    category: typeof rawParams.category === "string" ? rawParams.category : undefined,
    search: typeof rawParams.search === "string" ? rawParams.search : undefined,
  });

  const { category, search } = parsedParams.success
    ? parsedParams.data
    : { category: undefined, search: undefined };
  const sort = rawParams.sort === "price_asc" || rawParams.sort === "price_desc"
    ? rawParams.sort : "newest";
  const [catalog, categories] = await Promise.all([publicProducts(), publicCategories()]);
  const style = topwearStyles.find(item => item.slug === rawParams.topwear);
  const term = search?.toLowerCase();
  const products = catalog.filter(product =>
    (!style || topwearStyle(product) === style.slug) &&
    (!category || category === product.category.slug) &&
    (!term || product.name.toLowerCase().includes(term) || product.description.toLowerCase().includes(term))
  );
  if (sort !== "newest") {
    const direction = sort === "price_asc" ? 1 : -1;
    products.sort((a, b) => direction * (a.price - b.price) || a.name.localeCompare(b.name));
  }

  // Active Category Name for title
  const activeCategoryObj = categories.find((c) => c.slug === category);
  const cards = products.map(({ id, name, slug, price, regularPrice, stock, images }) => ({
    id, name, slug, price, regularPrice, stock, images: images.slice(0, 1),
  }));
  if (rawParams.wishlist === "1") {
    return <div className="shop-page store-shell py-8 sm:py-12 space-y-8">
      <h1 className="display-type text-5xl uppercase sm:text-7xl">Wishlist</h1>
      <WishlistGrid products={cards} />
    </div>;
  }

  return (
    <div className="shop-page store-shell py-8 sm:py-12 space-y-8">
      {/* Catalog Title Banner */}
      <div className="space-y-2">
        <h1 className="display-type text-5xl uppercase sm:text-7xl">
          {style?.label || activeCategoryObj?.name || "All merch"}
        </h1>
        <p className="text-sm text-shop-muted max-w-xl">
          Anime-inspired tees, graphic hoodies, and accessories printed to order.
        </p>
      </div>

      {/* Filter and Search Controls */}
      <Suspense fallback={null}>
        <ProductFilter
          categories={categories}
          currentCategory={category}
          currentSearch={search}
          currentSort={sort}
        />
      </Suspense>

      {/* Products Grid */}
      <div className="pt-2">
        <div className="flex items-center justify-between text-xs text-shop-muted mb-4">
          <span>SHOWING {products.length} {products.length === 1 ? "PIECE" : "PIECES"}</span>
          {search && (
            <span>
              FILTERED BY: &ldquo;{search}&rdquo;
            </span>
          )}
        </div>

        <ProductGrid products={cards} prioritizeFirstRow />
      </div>
    </div>
  );
}
