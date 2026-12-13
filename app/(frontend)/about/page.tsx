import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Target, Eye, Award } from "lucide-react";
import { PageHeader, CtaBand } from "@/components/site/ui";
import { getCompany, getTeam } from "@/lib/data";

export const metadata: Metadata = { title: "About", description: "About Anek Construction — founded 2008, NCIC-registered construction and civil engineering company in Malawi." };

export default async function About() {
  const [company, team] = await Promise.all([getCompany(), getTeam()]);
  return (
    <>
      <PageHeader kicker="About us" title="About Anek Construction" intro="Committed to quality, sustainable and safe construction solutions across Malawi since 2008." />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold text-[#0b2f4a]">Who we are</h2>
            <p className="mt-4 text-lg text-slate-600">
              Anek Construction was founded in {company.founded} and is {company.registration.toLowerCase()} We provide
              innovative, high-quality civil and building solutions across Malawi — from sewerage and roads to schools
              and specialised steel container installations.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-[#f7f2e7] p-6">
                <Target className="h-7 w-7 text-[#f26b1d]" />
                <h3 className="mt-3 font-bold text-[#0b2f4a]">Our mission</h3>
                <p className="mt-2 text-slate-600">{company.mission}</p>
              </div>
              <div className="rounded-2xl bg-[#f7f2e7] p-6">
                <Eye className="h-7 w-7 text-[#f26b1d]" />
                <h3 className="mt-3 font-bold text-[#0b2f4a]">Our vision</h3>
                <p className="mt-2 text-slate-600">{company.vision}</p>
              </div>
            </div>
          </div>
          <div className="relative h-96 overflow-hidden rounded-2xl shadow-lg">
            <Image src="/images/about.svg" alt="Illustration of Anek Construction works across Malawi" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {company.values.map((v) => (
            <div key={v.title} className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
              <ShieldCheck className="h-6 w-6 text-[#f26b1d]" />
              <h3 className="mt-3 font-bold text-[#0b2f4a]">{v.title}</h3>
              <p className="mt-2 text-slate-600">{v.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 flex items-start gap-2 rounded-2xl bg-[#0b2f4a] p-5 text-slate-100">
          <Award className="mt-0.5 h-5 w-5 shrink-0 text-orange-400" />
          <span>{company.registration} Quality assurance and health &amp; safety practices are embedded in our site management on every project.</span>
        </p>
      </section>

      <section className="bg-[#f7f2e7]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-extrabold text-[#0b2f4a]">Meet our core team</h2>
            <Link href="/team" className="inline-flex items-center gap-1 font-bold text-[#0b2f4a] hover:text-[#f26b1d]">Team profiles <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <article key={m.name} className="rounded-2xl bg-white p-6 text-center ring-1 ring-slate-200">
                <div className="relative mx-auto h-28 w-28 overflow-hidden rounded-full ring-4 ring-[#f26b1d]/30">
                  <Image src={m.image} alt={`${m.name} (placeholder visual)`} fill sizes="112px" className="object-cover" />
                </div>
                <h3 className="mt-4 font-bold text-[#0b2f4a]">{m.name}</h3>
                <p className="text-sm font-semibold text-[#f26b1d]">{m.role}</p>
                <p className="mt-2 text-sm text-slate-600">{m.bio}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-500">Team visuals are placeholders pending approved photographs; profiles can be updated in the CMS.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
