"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createProduct, updateProduct } from "@/app/actions/admin-products";
import { AdminProductInput } from "@/lib/validations/admin-product";
import { getVariants, variantsSchema } from "@/lib/validations/variants";
import { splitVariant, variantLabelFor } from "@/lib/variant-label";
import { productSlug } from "@/lib/product-slug";
import { paiseToRupees } from "@/lib/utils";
import { ProductImageUploader } from "./ProductImageUploader";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";

interface CategoryOption {
  id: string;
  name: string;
}

interface ProductFormProps {
  categories: CategoryOption[];
  initialData?: {
    id: string;
    name: string;
    slug: string;
    description: string;
    fabric: string | null;
    gsm: number | null;
    fit: string | null;
    washCare: string | null;
    price: number; // in paise
    regularPrice: number | null;
    stock: number;
    categoryId: string;
    isActive: boolean;
    images: string[];
    qikinkVariants: unknown;
    updatedAt: Date;
  };
}

export function ProductForm({ categories, initialData }: ProductFormProps) {
  const router = useRouter();
  const isEditing = !!initialData;

  const [name, setName] = useState(initialData?.name || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [isSlugManuallyEdited, setIsSlugManuallyEdited] = useState(isEditing);
  const [description, setDescription] = useState(initialData?.description || "");
  const [priceInRupees, setPriceInRupees] = useState<string | number>(
    initialData?.price ? paiseToRupees(initialData.regularPrice ?? initialData.price) : ""
  );
  const [salePrice, setSalePrice] = useState(initialData?.regularPrice ? String(paiseToRupees(initialData.price)) : "");
  const [stock, setStock] = useState<string | number>(initialData?.stock ?? 0);
  const [categoryId, setCategoryId] = useState(
    initialData?.categoryId || categories[0]?.id || ""
  );
  const [isActive, setIsActive] = useState(initialData?.isActive ?? true);
  const [images, setImages] = useState<string[]>(initialData?.images || []);
  const [variantRows, setVariantRows] = useState(() =>
    getVariants(initialData?.qikinkVariants).map(({ label, sku, blankSku }) => ({
      key: sku, ...splitVariant(label), sku, blankSku: blankSku ?? "",
    }))
  );

  const [isSaving, setIsSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleNameChange = (val: string) => {
    setName(val);
    if (!isSlugManuallyEdited) {
      setSlug(productSlug(val));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (uploadingPhoto || isSaving) return;
    const variants = variantsSchema.safeParse(
      variantRows.map(({ label, colour, size, sku, blankSku }) => {
        const original = splitVariant(label);
        const unchanged = original.colour === colour.trim() && original.size === size.trim();
        return { label: unchanged ? label : variantLabelFor(colour, size), sku, blankSku: blankSku.trim() || undefined };
      })
    );
    if (!variants.success) {
      setError("Check that each size and colour combination has a unique label and a valid, unique Qikink Store SKU.");
      return;
    }
    setIsSaving(true);
    setError(null);

    const fields = new FormData(e.currentTarget);
    const detail = (key: string) => fields.get(key)?.toString().trim() || null;
    const gsm = detail("gsm");
    const payload: AdminProductInput = {
      name,
      slug,
      description,
      fabric: detail("fabric"), gsm: gsm ? Number(gsm) : null, fit: detail("fit"), washCare: detail("washCare"),
      priceInRupees: Number(priceInRupees),
      salePriceInRupees: salePrice.trim() ? Number(salePrice) : null,
      stock: Number(stock),
      categoryId,
      isActive,
      images,
      qikinkVariants: variants.data,
    };

    try {
      const res = isEditing
          ? await updateProduct(initialData.id, payload, initialData.updatedAt.toISOString())
        : await createProduct(payload);

      if (!res.success) {
        setError(res.error || "Failed to save product.");
        setIsSaving(false);
        return;
      }

      router.push("/admin/products");
      router.refresh();
    } catch (err) {
      console.error("Save product error:", err);
      setError("An unexpected error occurred while saving.");
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl">
      <div className="flex items-center justify-between">
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Products
        </Link>

        <button
          type="submit"
          disabled={isSaving || uploadingPhoto}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-slate-900 hover:bg-slate-700 text-slate-50 text-xs font-black uppercase tracking-wider transition-all disabled:opacity-50"
        >
          {isSaving ? (
            <div className="w-4 h-4 border-2 border-slate-200 border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <Save className="w-3.5 h-3.5" />
              <span>{isEditing ? "Update Drop" : "Publish Drop"}</span>
            </>
          )}
        </button>
      </div>

      <div className="grid gap-2 rounded-lg border p-5">
        <h2 className="font-semibold">Sizes and colours</h2>
        <p className="text-sm text-slate-600">
          Add one row per combination from Qikink Product Variations. Copy its Store SKU for fulfilment and its optional Product SKU for stock reports. For accessories, enter the option name in the size field.
        </p>
        {variantRows.map((row, index) => (
          <fieldset key={row.key} className="grid gap-2 border-b py-3 sm:grid-cols-2 lg:grid-cols-4">
            <legend className="sr-only">Option {index + 1}</legend>
            {([["colour", "Colour"], ["size", "Size or option"], ["sku", "Store SKU"], ["blankSku", "Product SKU"]] as const).map(([field, title]) => (
              <label key={field} className="grid gap-1 text-sm">{title}
                <input className="min-w-0 rounded border p-2" required={field === "size" || field === "sku"}
                  value={row[field]} onChange={event => setVariantRows(rows => rows.map(item =>
                    item.key === row.key ? { ...item, [field]: event.target.value } : item))} />
              </label>
            ))}
            <button type="button" className="justify-self-start text-sm underline"
              onClick={() => setVariantRows(rows => rows.filter(item => item.key !== row.key))}>Remove option</button>
          </fieldset>
        ))}
        <button type="button" className="justify-self-start rounded border px-3 py-2 text-sm" onClick={() => {
          const key = crypto.randomUUID();
          setVariantRows(rows => [...rows, { key, colour: "", size: "", label: "", sku: "", blankSku: "" }]);
        }}>Add size or colour</button>
      </div>

      {error && (
        <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
          {error}
        </div>
      )}

      {/* Main Info Card */}
      <div className="p-6 sm:p-8 rounded-lg bg-slate-50 border border-slate-200 space-y-6">
        <h2 className="text-base font-bold text-slate-900 uppercase tracking-wider font-mono">
          Product Details
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-mono font-bold tracking-wider uppercase text-slate-700 mb-2">
              Drop Title *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}

              className="w-full px-4 py-3 bg-[#fff] border border-slate-200 rounded-md text-sm text-slate-900 placeholder-zinc-600 focus:outline-none focus:border-rose-500"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-bold tracking-wider uppercase text-slate-700 mb-2">
              URL Slug *
            </label>
            <input
              type="text"
              required
              value={slug}
              onChange={(e) => {
                setSlug(e.target.value);
                setIsSlugManuallyEdited(true);
              }}

              className="w-full px-4 py-3 bg-[#fff] border border-slate-200 rounded-md text-sm text-slate-900 placeholder-zinc-600 focus:outline-none focus:border-rose-500 font-mono"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono font-bold tracking-wider uppercase text-slate-700 mb-2">
            Description & Specifications *
          </label>
          <textarea
            required
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}

            className="w-full px-4 py-3 bg-[#fff] border border-slate-200 rounded-md text-sm text-slate-900 placeholder-zinc-600 focus:outline-none focus:border-rose-500"
          />
        </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1 text-sm">Fabric
              <input name="fabric" maxLength={200} defaultValue={initialData?.fabric ?? ""} className="rounded border bg-white p-2" />
            </label>
            <label className="grid gap-1 text-sm">Fabric weight (GSM)
              <input name="gsm" type="number" min="1" max="2147483647" step="1" defaultValue={initialData?.gsm ?? ""} className="rounded border bg-white p-2" />
            </label>
            <label className="grid gap-1 text-sm">Fit
              <input name="fit" maxLength={200} defaultValue={initialData?.fit ?? ""} className="rounded border bg-white p-2" />
            </label>
            <label className="grid gap-1 text-sm">Wash care
              <textarea name="washCare" maxLength={1000} defaultValue={initialData?.washCare ?? ""} className="rounded border bg-white p-2" />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <label className="block text-xs font-mono font-bold tracking-wider uppercase text-slate-700 mb-2">
              Regular price (₹) *
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 font-bold">
                ₹
              </span>
              <input
                type="number"
                required
                min="0.01"
                step="0.01"
                value={priceInRupees}
                onChange={(e) => setPriceInRupees(e.target.value)}

                className="w-full pl-8 pr-4 py-3 bg-[#fff] border border-slate-200 rounded-md text-sm text-slate-900 placeholder-zinc-600 focus:outline-none focus:border-rose-500 font-mono"
              />
            </div>
            <label htmlFor="sale-price" className="mt-4 block text-xs font-bold text-slate-700">Sale price (₹)</label>
            <input id="sale-price" type="number" min="0.01" step="0.01" value={salePrice}
              onChange={event => setSalePrice(event.target.value)}
              className="mt-2 w-full px-4 py-2 bg-[#fff] border border-slate-200 rounded-md text-sm text-slate-900" />
            <p className="mt-1 text-xs text-slate-600">Clear the sale price to end the discount.</p>
          </div>

          <div>
            <label className="block text-xs font-mono font-bold tracking-wider uppercase text-slate-700 mb-2">
              Stock Quantity *
            </label>
            <input
              type="number"
              required
              min={0}
              step={1}
              value={stock}
              onChange={(e) => setStock(e.target.value)}

              className="w-full px-4 py-3 bg-[#fff] border border-slate-200 rounded-md text-sm text-slate-900 placeholder-zinc-600 focus:outline-none focus:border-rose-500 font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-bold tracking-wider uppercase text-slate-700 mb-2">
              Category *
            </label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full px-4 py-3 bg-[#fff] border border-slate-200 rounded-md text-sm text-slate-900 focus:outline-none focus:border-rose-500"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <input
            type="checkbox"
            id="isActive"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
            className="w-4 h-4 rounded bg-[#fff] border-slate-200 text-red-800 focus:ring-0"
          />
          <label htmlFor="isActive" className="text-xs font-bold text-slate-700 cursor-pointer">
            Drop is Active (Visible on storefront & search catalog)
          </label>
        </div>
      </div>

      {/* Media Uploader Card */}
      <div className="p-6 sm:p-8 rounded-lg bg-slate-50 border border-slate-200">
        <ProductImageUploader images={images} onChange={setImages} onUploading={setUploadingPhoto} />
      </div>
    </form>
  );
}
