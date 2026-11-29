export function splitVariant(label: string) {
  const pair = /^(.+)\s+(?:-|\/)\s+(.+)$/.exec(label);
  return { label, colour: pair?.[1].trim() ?? "", size: pair?.[2].trim() ?? label };
}

export function variantLabelFor(colour: string, size: string) {
  return [colour.trim(), size.trim()].filter(Boolean).join(" - ");
}
