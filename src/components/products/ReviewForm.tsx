"use client";

import { useActionState } from "react";
import { saveReview } from "@/app/actions/reviews";

export function ReviewForm({ productId }: { productId: string }) {
  const [message, action, pending] = useActionState(saveReview.bind(null, productId), "");
  return <details className="mt-5"><summary className="cursor-pointer font-semibold">Write a review</summary>
    <form action={action} className="mt-3 grid max-w-xl gap-3">
      <label>Your rating <select required name="rating" defaultValue="" className="border p-2">
        <option disabled value="">Choose stars</option>{[5,4,3,2,1].map(n => <option key={n} value={n}>{n} / 5</option>)}
      </select></label>
      <label>Your review<textarea name="body" required maxLength={1500} rows={3} className="mt-1 block w-full border p-2" /></label>
      <button disabled={pending} className="drop-button drop-button-primary justify-self-start">{pending ? "Saving…" : "Save review"}</button>
      {message && <p role="status">{message}</p>}
    </form></details>;
}
