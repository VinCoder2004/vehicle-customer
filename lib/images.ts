import fs from "node:fs";
import path from "node:path";

const extensions = ["jpg", "jpeg", "png", "webp"] as const;

export function vehicleImageInfo(sku: string) {
  const safe = sku.replace(/[^A-Za-z0-9_-]/g, "");
  for (const ext of extensions) {
    const file = path.join(
      process.cwd(),
      "public",
      "vehicles",
      `${safe}.${ext}`,
    );
    if (fs.existsSync(file)) {
      return { src: `/vehicles/${safe}.${ext}`, isReferencePhoto: true };
    }
  }
  return { src: "/placeholder.svg", isReferencePhoto: false };
}

export function vehicleImage(sku: string) {
  return vehicleImageInfo(sku).src;
}
