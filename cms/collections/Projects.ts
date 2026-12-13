import type { CollectionConfig } from "payload";
import { adminOnly, publicPublished, staffOnly } from "../access.ts";

export const Projects: CollectionConfig = {
  slug: "projects",
  admin: { useAsTitle: "title", defaultColumns: ["title", "category", "status", "published"] },
  access: { read: publicPublished, create: staffOnly, update: staffOnly, delete: adminOnly },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "slug", type: "text", required: true, unique: true, index: true },
    { name: "category", type: "select", required: true, options: ["Civil Works", "Building Construction", "Steel Container Installations", "Road Maintenance", "Supply and Installation", "Infrastructure"].map((v) => ({ label: v, value: v })) },
    { name: "status", type: "select", required: true, defaultValue: "completed", options: [{ label: "Completed", value: "completed" }, { label: "Ongoing", value: "ongoing" }] },
    { name: "location", type: "text", required: true },
    { name: "client", type: "text", admin: { description: "Only publish with permission." } },
    { name: "summary", type: "textarea", required: true },
    { name: "description", type: "textarea", required: true },
    { name: "scope", type: "array", fields: [{ name: "item", type: "text", required: true }] },
    { name: "image", type: "upload", relationTo: "media", required: true },
    { name: "imageKind", type: "select", defaultValue: "illustration", options: [{ label: "Illustration (AI/original artwork)", value: "illustration" }, { label: "Actual project photograph", value: "photograph" }] },
    { name: "featured", type: "checkbox", defaultValue: false },
    { name: "published", type: "checkbox", defaultValue: false, index: true },
    { name: "order", type: "number", defaultValue: 0 },
  ],
};
