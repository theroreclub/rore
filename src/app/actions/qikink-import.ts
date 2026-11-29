"use server";

import { revalidatePath, updateTag } from "next/cache";
import { catalogTag } from "@/lib/public-catalog";
import { importSlug } from "@/lib/product-slug";
import { requireAdminSession } from "@/lib/auth-checks";
import { prisma } from "@/lib/prisma";
import { mergeCatalogVariants, readCatalogCsv, VariantImportError } from "@/lib/qikink/catalog-import";

export async function importQikinkProducts(_previous: string, data: FormData) {
  await requireAdminSession();
  if (process.env.QIKINK_MODE !== "live") return "The catalog import requires the live Qikink store.";
  const file = data.get("file");
  const categoryId = data.get("categoryId");
  if (!(file instanceof File) || !file.size || file.size > 512000) return "Choose a CSV file up to 500 KB.";
  if (typeof categoryId !== "string" || !categoryId) return "Choose a category for these designs.";
  let designs;
  try {
    designs = readCatalogCsv(await file.text());
  } catch (error) {
    return error instanceof Error ? error.message.slice(0, 250) : "Check the CSV format.";
  }
  try {
    const { created, updated } = await prisma.$transaction(async tx => {
      const existing = await tx.product.findMany({
        where: { qikinkProductId: { in: designs.map(design => design.qikinkProductId) } },
        select: { id: true, qikinkProductId: true, qikinkVariants: true, updatedAt: true },
      });
      const byDesign = new Map(existing.map(product => [product.qikinkProductId, product]));
      const drafts = designs.filter(design => !byDesign.has(design.qikinkProductId));
      if (drafts.length) {
        const taken = new Set((await tx.product.findMany({ select: { slug: true } })).map(row => row.slug));
        await tx.product.createMany({
          data: drafts.map(product => ({
            ...product, slug: importSlug(product.name, product.qikinkProductId, taken), description: "", categoryId,
            images: [], isActive: false,
          })),
        });
      }
      let updated = 0;
      for (const design of designs) {
        const product = byDesign.get(design.qikinkProductId);
        if (!product || !design.qikinkVariants.length) continue;
        const result = mergeCatalogVariants(product.qikinkVariants, design.qikinkVariants, design.qikinkProductId);
        if (!result.changed) continue;
        await tx.product.update({
          where: { id: product.id, updatedAt: product.updatedAt }, data: { qikinkVariants: result.variants },
        });
        updated++;
      }
      return { created: drafts.length, updated };
    }, { isolationLevel: "Serializable", timeout: 30000 });
    if (updated) updateTag(catalogTag);
    revalidatePath("/admin/products");
    return `Created ${created} draft(s). Updated options on ${updated} existing design(s). ${designs.length - created - updated} unchanged.`;
  } catch (error) {
    return error instanceof VariantImportError ? error.message : "Import could not be saved. Check the category, refresh and try again.";
  }
}
