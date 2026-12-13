import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Download, FileText } from "lucide-react";
import { PageHeader, CtaBand } from "@/components/site/ui";
import { getCompany, getProjects, getServices, getTeam } from "@/lib/data";

export const metadata: Metadata = { title: "Company Profile", description: "Download the Anek Construction company profile (PDF)." };

export default async function CompanyProfile() {
  const [company, services, projects, team] = await Promise.all([getCompany(), getServices(), getProjects(), getTeam()]);
  return (
    <>
      <PageHeader kicker="Company profile" title="Anek Construction company profile" intro="Our background, capabilities, team and project experience — view online or download the PDF." />
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <div className="rounded-2xl bg-white p-8 shadow-md ring-1 ring-slate-200 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <Image src="/images/anek-logo.png" alt="Anek Construction logo" width={120} height={120} className="rounded" />
            <a href="/company-profile.pdf" download className="inline-flex items-center gap-2 rounded-lg bg-[#f26b1d] px-6 py-3 font-bold text-white hover:bg-[#d9550f]">
              <Download className="h-5 w-5" /> Download PDF
            </a>
          </div>
          <h2 className="mt-8 text-3xl font-extrabold text-[#0b2f4a]">{company.name}</h2>
          <p className="mt-2 text-lg text-slate-600">{company.tagline}</p>
          <div className="mt-8 space-y-3 text-slate-700">
            <p><strong className="text-[#0b2f4a]">Founded:</strong> {company.founded}</p>
            <p><strong className="text-[#0b2f4a]">Registration:</strong> {company.registration}</p>
            <p><strong className="text-[#0b2f4a]">Mission:</strong> {company.mission}</p>
            <p><strong className="text-[#0b2f4a]">Vision:</strong> {company.vision}</p>
            <p><strong className="text-[#0b2f4a]">Address:</strong> {company.address}</p>
            <p><strong className="text-[#0b2f4a]">Phone:</strong> {company.phones.join(" · ")}</p>
            <p><strong className="text-[#0b2f4a]">Email:</strong> {company.email}</p>
          </div>
          <h3 className="mt-10 text-2xl font-extrabold text-[#0b2f4a]">Services</h3>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-700">
            {services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`} className="font-semibold hover:text-[#f26b1d]">{s.title}</Link> — {s.short}</li>)}
          </ul>
          <h3 className="mt-10 text-2xl font-extrabold text-[#0b2f4a]">Leadership</h3>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-700">
            {team.map((m) => <li key={m.name}><strong>{m.name}</strong> — {m.role}</li>)}
          </ul>
          <h3 className="mt-10 text-2xl font-extrabold text-[#0b2f4a]">Selected project experience</h3>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-700">
            {projects.map((p) => <li key={p.slug}><Link href={`/projects/${p.slug}`} className="font-semibold hover:text-[#f26b1d]">{p.title}</Link> ({p.location}) — {p.summary}</li>)}
          </ul>
          <p className="mt-10 inline-flex items-center gap-2 text-sm text-slate-500"><FileText className="h-4 w-4" /> The downloadable PDF mirrors this page. The CMS media library holds the current approved profile file.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
