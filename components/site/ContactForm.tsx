"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";

type Status = { kind: "idle" | "sending" | "success" | "error"; message?: string };

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const body = (await res.json().catch(() => ({}))) as { error?: string; errors?: Record<string, string[]> };
      if (!res.ok) {
        const first = body.errors ? Object.values(body.errors)[0]?.[0] : undefined;
        setStatus({ kind: "error", message: first ?? body.error ?? "Your enquiry could not be sent. Please try again or call us." });
        return;
      }
      form.reset();
      setStatus({ kind: "success", message: "Thank you — your enquiry has been received. We will respond shortly." });
    } catch {
      setStatus({ kind: "error", message: "Your enquiry could not be sent. Please check your connection and try again." });
    }
  }
  const input = "w-full rounded-lg border border-slate-300 p-3 focus:border-[#f26b1d] focus:ring-2 focus:ring-[#f26b1d]/30 focus:outline-none";
  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate={false}>
      <div aria-live="polite">
        {status.kind === "success" ? <p role="status" className="rounded-lg bg-emerald-50 p-4 font-semibold text-emerald-800 ring-1 ring-emerald-200">{status.message}</p> : null}
        {status.kind === "error" ? <p role="alert" className="rounded-lg bg-red-50 p-4 font-semibold text-red-800 ring-1 ring-red-200">{status.message}</p> : null}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="f-name" className="mb-1 block font-semibold text-[#0b2f4a]">Full name *</label>
          <input id="f-name" name="name" required autoComplete="name" className={input} placeholder="Full name" />
        </div>
        <div>
          <label htmlFor="f-email" className="mb-1 block font-semibold text-[#0b2f4a]">Email address *</label>
          <input id="f-email" type="email" name="email" required autoComplete="email" className={input} placeholder="Email address" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="f-phone" className="mb-1 block font-semibold text-[#0b2f4a]">Phone (optional)</label>
          <input id="f-phone" type="tel" name="phone" autoComplete="tel" className={input} placeholder="Phone number" />
        </div>
        <div>
          <label htmlFor="f-org" className="mb-1 block font-semibold text-[#0b2f4a]">Organisation (optional)</label>
          <input id="f-org" name="organisation" autoComplete="organization" className={input} placeholder="Organisation" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="f-category" className="mb-1 block font-semibold text-[#0b2f4a]">Enquiry type</label>
          <select id="f-category" name="category" className={input} defaultValue="general">
            <option value="general">General enquiry</option>
            <option value="quotation">Request a quotation</option>
            <option value="partnership">Partnership</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div>
          <label htmlFor="f-subject" className="mb-1 block font-semibold text-[#0b2f4a]">Subject *</label>
          <input id="f-subject" name="subject" required className={input} placeholder="Subject" />
        </div>
      </div>
      <div>
        <label htmlFor="f-message" className="mb-1 block font-semibold text-[#0b2f4a]">Message *</label>
        <textarea id="f-message" name="message" required rows={6} className={input} placeholder="Tell us about your project or enquiry…" />
      </div>
      {/* Honeypot: hidden from people, bots typically fill it. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <Button type="submit" size="lg" disabled={status.kind === "sending"} className="w-full bg-[#f26b1d] font-bold text-white hover:bg-[#d9550f] sm:w-auto">
        {status.kind === "sending" ? "Sending…" : "Send enquiry"}
      </Button>
    </form>
  );
}
