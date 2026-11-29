import Link from "next/link";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { ReviewForm } from "./ReviewForm";

type Review = { body: string; rating: number; total: number; average: number };

export async function getReviews(id: string): Promise<Review[]> {
  if (!process.env.DATABASE_URL) return [];
  return prisma.$queryRaw<Review[]>`SELECT body, rating, (count(*) OVER ())::int AS total,
    (avg(rating) OVER ())::float8 AS average FROM rore_private.product_review
    WHERE product_id=${id} ORDER BY updated_at DESC, user_id LIMIT 20`;
}

function Stars({ rating }: { rating: number }) {
  const n = Math.round(rating);
  return <span aria-hidden="true" className="text-shop-wine">{"★".repeat(n)}{"☆".repeat(5-n)}</span>;
}

export function RatingSummary({ reviews }: { reviews: Review[] }) {
  const first = reviews[0];
  return <a href="#customer-reviews" className="inline-flex items-center gap-2 text-sm"><Stars rating={first?.average ?? 0} />
    {first ? `${first.average.toFixed(1)} / 5 · ${first.total} ${first.total === 1 ? "review" : "reviews"}` : "No reviews yet"}
  </a>;
}

export async function ReviewSection({ productId, slug, reviews, preview }: { productId: string; slug: string; reviews: Review[]; preview: boolean }) {
  const session = preview ? null : await auth();
  return <section id="customer-reviews" className="scroll-mt-24 border-t pt-7">
    <h2 className="display-type text-3xl uppercase">Customer reviews</h2>
    {reviews.length ? <ul className="mt-4 divide-y">{reviews.map((review, index) => <li key={index} className="space-y-2 py-3">
      <span className="sr-only">{review.rating} out of 5 stars</span><Stars rating={review.rating} /> · Verified customer
      <p className="whitespace-pre-line break-words">{review.body}</p>
    </li>)}</ul> : <p className="mt-3">No customer reviews yet.</p>}
    {!preview && (session?.user ? <ReviewForm productId={productId} /> :
      <Link className="store-text-link mt-3 inline-block" href={`/login?callbackUrl=/products/${slug}`}>Sign in to review your purchase</Link>)}
  </section>;
}
