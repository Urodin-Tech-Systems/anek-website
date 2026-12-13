import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  organisation: z.string().trim().max(160).optional().or(z.literal("")),
  category: z.enum(["general", "quotation", "partnership", "other"]).default("general"),
  subject: z.string().trim().min(3, "Please enter a subject.").max(200),
  message: z.string().trim().min(10, "Please enter a message of at least 10 characters.").max(5000),
  /** Honeypot — must be empty. Real visitors never see this field. */
  website: z.string().max(0).optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
