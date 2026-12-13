import type { CollectionConfig } from "payload";
import { isAdmin } from "../../lib/access.ts";

export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: { useAsTitle: "email" },
  access: {
    admin: ({ req: { user } }) => isAdmin(user) || !!user,
    create: async ({ req }) => {
      if (!req.user) {
        const { totalDocs } = await req.payload.count({ collection: "users", overrideAccess: true });
        return totalDocs === 0;
      }
      return isAdmin(req.user);
    },
    read: ({ req: { user } }) => !!user,
    update: ({ req: { user }, id }) => isAdmin(user) || (!!user && String(user.id) === String(id)),
    delete: ({ req: { user } }) => isAdmin(user),
  },
  hooks: {
    beforeChange: [
      async ({ data, req, operation }) => {
        if (operation === "create") {
          const { totalDocs } = await req.payload.count({ collection: "users", overrideAccess: true });
          if (totalDocs === 0) return { ...data, role: "admin" };
          if (process.env.ANEK_BOOTSTRAP_ADMIN === "1" && data.role === "admin") return data;
          if (!isAdmin(req.user)) return { ...data, role: "editor" };
        }
        return data;
      },
    ],
  },
  fields: [
    { name: "name", type: "text", required: true },
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "editor",
      options: [
        { label: "Administrator", value: "admin" },
        { label: "Editor", value: "editor" },
      ],
      access: { update: ({ req: { user } }) => isAdmin(user) },
    },
  ],
};
