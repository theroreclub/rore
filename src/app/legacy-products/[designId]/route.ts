import { prisma } from "@/lib/prisma";

export async function GET(request: Request, { params }: RouteContext<"/legacy-products/[designId]">) {
  const { designId } = await params;
  const product = /^\d{1,18}$/.test(designId) && process.env.DATABASE_URL
    ? await prisma.product.findUnique({ where: { qikinkProductId: designId, isActive: true }, select: { slug: true } })
    : null;
  if (!product) return new Response(null, { status: 404 });
  const path = `/products/${product.slug}`;
  if (product.slug === `qikink-${designId}`) return new Response(null, { status: 503, headers: { "Retry-After": "60" } });
  return new Response(null, { status: 301, headers: { Location: path + new URL(request.url).search } });
}
