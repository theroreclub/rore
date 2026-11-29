"use client";

import { useActionState } from "react";
import { importQikinkProducts } from "@/app/actions/qikink-import";

export function QikinkCatalogImport({ categories }: { categories: { id: string; name: string }[] }) {
  const [message, action, pending] = useActionState(importQikinkProducts, "");
  return (
      <form action={action} className="mt-4 grid max-w-xl gap-4">
        <p className="text-sm text-slate-700">
          Upload your CSV directly from Qikink My Products to create drafts with their names and selling prices.
          Add photos, a description and the Store SKU for each size and colour before publishing.
          If Qikink lists a price range, choose a retail price in the editor.
        </p>
        <p className="text-sm text-slate-700">
          To add sizes or colours to new or existing designs, fill in the{" "}
          <a href="/qikink-import-template.csv" download className="underline">variant CSV template</a> with one Qikink Store SKU per combination. Existing designs keep their prices, photos and other options.
        </p>
        <label>Category <select className="block bg-slate-50 p-2" name="categoryId" required>
          {categories.map(category => <option key={category.id} value={category.id}>{category.name}</option>)}
        </select></label>
        <label>Design CSV <input className="block mt-1" name="file" type="file" accept=".csv,text/csv" required /></label>
        <button className="drop-button drop-button-primary justify-self-start" disabled={pending}>{pending ? "Importing…" : "Import designs and options"}</button>
        {message && <p role="status">{message}</p>}
      </form>
  );
}
