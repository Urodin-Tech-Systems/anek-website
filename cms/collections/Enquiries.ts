import type { CollectionConfig } from "payload";
import nodemailer from "nodemailer";
import { adminOnly, anyone, staffOnly } from "../access.ts";

async function notify(req: { payload: { logger: { info: (m: string) => void; warn: (m: string) => void } }; data: Record<string, unknown> }) {
  const to = process.env.ENQUIRY_NOTIFY_EMAIL;
  if (!to && !process.env.SMTP_HOST) return;
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST ?? "127.0.0.1",
      port: Number(process.env.SMTP_PORT ?? 1025),
      secure: process.env.SMTP_SECURE === 'true' || Number(process.env.SMTP_PORT ?? 1025) === 465,
      ...(process.env.SMTP_USER ? { auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS ?? '' } } : {}),
    });
    await transporter.sendMail({
      from: process.env.SMTP_FROM ?? process.env.EMAIL_FROM ?? "website@anek.mw",
      replyTo: process.env.ENQUIRY_REPLY_TO ?? process.env.SMTP_REPLY_TO,
      to: to ?? "info@anek.mw",
      subject: `Website enquiry: ${String(req.data.subject ?? "")}`,
      text: `Name: ${String(req.data.name ?? "")}\nEmail: ${String(req.data.email ?? "")}\nPhone: ${String(req.data.phone ?? "")}\nOrganisation: ${String(req.data.organisation ?? "")}\nCategory: ${String(req.data.category ?? "")}\n\n${String(req.data.message ?? "")}`,
    });
    req.payload.logger.info("Enquiry notification email sent.");
  } catch (err) {
    // The enquiry is persisted regardless; email is a notification channel only.
    req.payload.logger.warn(`Enquiry email notification failed: ${err instanceof Error ? err.message : String(err)}`);
  }
}

export const Enquiries: CollectionConfig = {
  slug: "enquiries",
  admin: { useAsTitle: "subject", defaultColumns: ["subject", "name", "email", "category", "status", "createdAt"] },
  access: { read: staffOnly, create: anyone, update: staffOnly, delete: adminOnly },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data?.website) throw new Error("Spam check failed.");
        return data;
      },
    ],
    afterChange: [async ({ doc, req }) => { await notify({ payload: req.payload, data: doc as unknown as Record<string, unknown> }); return doc; }],
  },
  fields: [
    { name: "name", type: "text", required: true, maxLength: 120 },
    { name: "email", type: "email", required: true },
    { name: "phone", type: "text" },
    { name: "organisation", type: "text" },
    { name: "category", type: "select", defaultValue: "general", options: ["general", "quotation", "partnership", "other"].map((v) => ({ label: v, value: v })) },
    { name: "subject", type: "text", required: true, maxLength: 200 },
    { name: "message", type: "textarea", required: true, maxLength: 5000 },
    { name: "website", type: "text", admin: { hidden: true }, access: { read: () => false } },
    { name: "status", type: "select", defaultValue: "new", options: ["new", "read", "responded", "closed"].map((v) => ({ label: v, value: v })), access: { create: () => false } },
  ],
};


