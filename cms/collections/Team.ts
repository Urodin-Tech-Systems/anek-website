import type { CollectionConfig } from "payload";
import { adminOnly, publicPublished, staffOnly } from "../access.ts";

export const Team: CollectionConfig = {
  slug: "team-members",
  admin: { useAsTitle: "name", defaultColumns: ["name", "role", "order", "published"] },
  access: { read: publicPublished, create: staffOnly, update: staffOnly, delete: adminOnly },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "role", type: "text", required: true },
    { name: "bio", type: "textarea", required: true },
    { name: "photo", type: "upload", relationTo: "media", admin: { description: "Use approved photographs; generated portraits must be labelled as placeholders." } },
    { name: "order", type: "number", defaultValue: 0 },
    { name: "published", type: "checkbox", defaultValue: false, index: true },
  ],
};
