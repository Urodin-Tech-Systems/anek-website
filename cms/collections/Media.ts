import type { CollectionConfig } from "payload";
import { adminOnly, anyone, staffOnly } from "../access.ts";

export const Media: CollectionConfig = {
  slug: "media",
  upload: { imageSizes: [{ name: "card", width: 900, height: 600, position: "centre" }, { name: "hero", width: 1920, height: 1080, position: "centre" }] },
  admin: { useAsTitle: "alt" },
  access: { read: anyone, create: staffOnly, update: staffOnly, delete: adminOnly },
  fields: [
    { name: "alt", type: "text", required: true, admin: { description: "Descriptive alt text for accessibility." } },
    { name: "caption", type: "text" },
    { name: "credit", type: "text", admin: { description: "Photographer/source, or 'Anek illustration' for generated artwork." } },
  ],
};
