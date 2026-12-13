import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Building2, CheckCircle2, MapPin } from "lucide-react";
import { PageHeader, CtaBand, StatusBadge } from "@/components/site/ui";
import { getProjects } from "@/lib/data";

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = (await getProjects()).find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary, openGraph: { title: p.title, description: p.summary, images: [p.image] } } : { title: "Project" };
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = (await getProjects()).find((p) => p.slug === slug);
  if (!project) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Project",
    name: project.title,
    description: project.summary,
    location: { "@type": "Place", name: project.location },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader kicker={project.category} title={project.title} intro={project.summary} />
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <Link href="/projects" className="inline-flex items-center gap-1 font-bold text-[#0b2f4a] hover:text-[#f26b1d]"><ArrowLeft className="h-4 w-4" /> Back to projects</Link>
        <div className="relative mt-6 h-96 overflow-hidden rounded-2xl shadow-lg">
          <Image src={project.image} alt={project.imageAlt} fill priority sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" />
          {project.imageKind === "illustration" ? <span className="absolute right-4 bottom-4 rounded bg-[#0b2f4a]/85 px-2 py-1 text-xs font-semibold text-white">Illustration — not a photograph of the completed project</span> : null}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <StatusBadge status={project.status} />
          <span className="inline-flex items-center gap-1 font-semibold text-slate-600"><MapPin className="h-4 w-4 text-[#f26b1d]" />{project.location}</span>
          {project.client ? <span className="inline-flex items-center gap-1 font-semibold text-slate-600"><Building2 className="h-4 w-4 text-[#f26b1d]" />Client: {project.client}</span> : null}
        </div>
        <h2 className="mt-8 text-2xl font-extrabold text-[#0b2f4a]">Project overview</h2>
        <p className="mt-3 text-lg leading-relaxed text-slate-600">{project.description}</p>
        {project.scope.length ? (
          <>
            <h2 className="mt-10 text-2xl font-extrabold text-[#0b2f4a]">Anek&apos;s scope of work</h2>
            <ul className="mt-4 space-y-2">
              {project.scope.map((s) => <li key={s} className="flex gap-2 text-slate-700"><CheckCircle2 className="h-5 w-5 shrink-0 text-[#f26b1d]" />{s}</li>)}
            </ul>
          </>
        ) : null}
      </section>
      <CtaBand title="Start your own project" text="Partner with Anek Construction for reliable, high-quality delivery." />
    </>
  );
}
