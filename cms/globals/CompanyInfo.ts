import type { GlobalConfig } from "payload";
import { adminOnly, anyone } from "../access.ts";

export const CompanyInfo: GlobalConfig = {
  slug: "company-info",
  access: { read: anyone, update: adminOnly },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "tagline", type: "textarea" },
    { name: "founded", type: "number" },
    { name: "registration", type: "textarea" },
    { name: "mission", type: "textarea" },
    { name: "vision", type: "textarea" },
    { name: "address", type: "text" },
    { name: "phones", type: "array", fields: [{ name: "number", type: "text", required: true }] },
    { name: "email", type: "email" },
    { name: "hours", type: "text" },
    { name: "latitude", type: "number" },
    { name: "longitude", type: "number" },
  ],
};
