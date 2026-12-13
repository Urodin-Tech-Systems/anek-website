import type { CollectionConfig } from "payload";
import { adminOnly, publicPublished, staffOnly } from "../access.ts";

export const Testimonials: CollectionConfig = {
  slug: "testimonials",
  admin: { useAsTitle: "attribution" },
  access: { read: publicPublished, create: staffOnly, update: staffOnly, delete: adminOnly },
  fields: [
    { name: "quote", type: "textarea", required: true },
    { name: "attribution", type: "text", required: true, admin: { description: "Client/organisation â€” only with explicit permission." } },
    { name: "approved", type: "checkbox", defaultValue: false },
    { name: "published", type: "checkbox", defaultValue: false, index: true },
  ],
};
