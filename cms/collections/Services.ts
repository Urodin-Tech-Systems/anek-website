import type { CollectionConfig } from "payload";
import { adminOnly, publicPublished, staffOnly } from "../access.ts";

export const Services: CollectionConfig = {
  slug: "services",
  admin: { useAsTitle: "title", defaultColumns: ["title", "order", "published"] },
  access: { read: publicPublished, create: staffOnly, update: staffOnly, delete: adminOnly },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "slug", type: "text", required: true, unique: true, index: true },
    { name: "short", type: "textarea", required: true },
    { name: "description", type: "textarea", required: true },
    { name: "includes", type: "array", fields: [{ name: "item", type: "text", required: true }] },
    { name: "image", type: "upload", relationTo: "media", required: true },
    { name: "order", type: "number", defaultValue: 0 },
    { name: "published", type: "checkbox", defaultValue: false, index: true },
  ],
};
