import { describe, expect, it } from "vitest";
import { enquirySchema } from "@/lib/enquiry-schema";

const valid = { name: "Mary Banda", email: "mary@example.mw", category: "quotation", subject: "School block quote", message: "Please quote for a school block in Lilongwe." };

describe("enquiry schema", () => {
  it("accepts a complete valid enquiry", () => { expect(enquirySchema.safeParse(valid).success).toBe(true); });
  it("rejects invalid email and short messages", () => {
    expect(enquirySchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, message: "hi" }).success).toBe(false);
  });
  it("rejects a filled honeypot (spam)", () => { expect(enquirySchema.safeParse({ ...valid, website: "http://spam" }).success).toBe(false); });
  it("defaults category to general", () => {
    const { category, ...rest } = valid;
    void category;
    expect(enquirySchema.parse(rest).category).toBe("general");
  });
});
