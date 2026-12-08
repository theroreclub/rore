const cutouts = new Set(["63901054", "63916648", "64564198", "64564474"]);

function garmentId(image: string) {
  const id = /^\/images\/products\/qikink-(\d+)\.webp$/.exec(image)?.[1];
  return id && cutouts.has(id) ? id : null;
}

export function garmentImage(image: string) {
  const id = garmentId(image);
  return id ? `/images/rack/${id}.webp` : image;
}

export function modelMockup(image: string) {
  const id = garmentId(image);
  return id ? `/images/looks/${id}.webp` : null;
}
