import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { PageHeader, CtaBand } from "@/components/site/ui";
import { getServices, getProjects } from "@/lib/data";
import { ProjectCard } from "@/components/site/ui";

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = (await getServices()).find((x) => x.slug === slug);
  return s ? { title: s.title, description: s.short } : { title: "Service" };
}

export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [services, projects] = await Promise.all([getServices(), getProjects()]);
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  const related = projects.filter((p) => p.category === service.title);
  return (
    <>
      <PageHeader kicker="Services" title={service.title} intro={service.short} />
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="relative h-80 overflow-hidden rounded-2xl shadow-md">
            <Image src={service.image} alt={service.imageAlt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-[#0b2f4a]">Scope of work</h2>
            <p className="mt-3 text-lg text-slate-600">{service.description}</p>
            <ul className="mt-6 space-y-3">
              {service.includes.map((inc) => <li key={inc} className="flex gap-2 text-slate-700"><CheckCircle2 className="h-5 w-5 shrink-0 text-[#f26b1d]" />{inc}</li>)}
            </ul>
            <Link href="/contact" className="mt-8 inline-flex rounded-lg bg-[#f26b1d] px-6 py-3 font-bold text-white hover:bg-[#d9550f]">Request a quote</Link>
          </div>
        </div>
        {related.length ? (
          <div className="mt-16">
            <h2 className="text-3xl font-extrabold text-[#0b2f4a]">Related project experience</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">{related.map((p) => <ProjectCard key={p.slug} project={p} />)}</div>
          </div>
        ) : null}
      </section>
      <CtaBand />
    </>
  );
}
