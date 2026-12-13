import { NextResponse } from "next/server";
import { getPayload } from "payload";
import config from "@payload-config";
import { enquirySchema } from "@/lib/enquiry-schema";

const attempts = new Map<string, { count: number; resetAt: number }>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = attempts.get(ip);
  if (!entry || entry.resetAt < now) { attempts.set(ip, { count: 1, resetAt: now + 60_000 }); return false; }
  entry.count += 1;
  return entry.count > 5;
}

export async function POST(req: Request) {
  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid request body." }, { status: 400 }); }
  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const errors: Record<string, string[]> = {};
    for (const issue of parsed.error.issues) { const k = String(issue.path[0] ?? "form"); (errors[k] ??= []).push(issue.message); }
    return NextResponse.json({ error: "Please correct the highlighted fields.", errors }, { status: 422 });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return NextResponse.json({ error: "Too many enquiries. Please try again in a minute." }, { status: 429 });
  try {
    const payload = await getPayload({ config });
    const data = { ...parsed.data };
    delete data.website;
    await payload.create({ collection: "enquiries", data: { ...data, phone: data.phone || undefined, organisation: data.organisation || undefined }, overrideAccess: false });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("Enquiry creation failed", err);
    return NextResponse.json({ error: "Your enquiry could not be saved. Please try again or contact us by phone." }, { status: 500 });
  }
}
