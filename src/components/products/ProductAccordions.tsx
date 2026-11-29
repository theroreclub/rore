type GarmentDetails = {
  description: string;
  fabric: string | null;
  gsm: number | null;
  fit: string | null;
  washCare: string | null;
};

export function ProductAccordions({ description, fabric, gsm, fit, washCare }: GarmentDetails) {
  const rows = [
    ["Fabric", fabric], ["Fabric weight", gsm ? `${gsm} GSM` : null],
    ["Fit", fit], ["Wash care", washCare],
  ].filter(([, value]) => value);



  return (
    <details open className="mt-5 border-t pt-5 text-sm">
      <summary className="cursor-pointer font-semibold">Product details</summary>
      <p className="mt-3 whitespace-pre-line">{description}</p>
      <dl className="mt-3 grid gap-2">
        {rows.map(([label, value]) => (
          <div key={label} className="grid gap-1 sm:grid-cols-[8rem_1fr]">
            <dt className="font-semibold">{label}</dt><dd className="whitespace-pre-line">{value}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
