import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ProjectDef } from "@/lib/content/defaults";

export function PageHeader({ kicker, title, intro }: { kicker: string; title: string; intro?: string }) {
  return (
    <section className="bg-[#0b2f4a] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <p className="text-sm font-bold tracking-[0.2em] text-orange-400 uppercase">{kicker}</p>
        <h1 className="mt-3 max-w-3xl text-4xl leading-tight font-extrabold sm:text-5xl">{title}</h1>
        {intro ? <p className="mt-4 max-w-2xl text-lg text-slate-200">{intro}</p> : null}
      </div>
    </section>
  );
}

export function CtaBand({ title = "Have a project in mind?", text = "Talk to Anek Construction about civil works, buildings, container installations or road maintenance." }) {
  return (
    <section className="bg-[#0b2f4a] text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center">
        <div>
          <h2 className="text-3xl font-extrabold">{title}</h2>
          <p className="mt-2 max-w-xl text-slate-200">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg" className="bg-[#f26b1d] font-bold text-white hover:bg-[#d9550f]">
            <Link href="/contact">Request a quote <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-white bg-transparent text-white hover:bg-white/10">
            <Link href="/company-profile">Company profile</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function StatusBadge({ status }: { status: ProjectDef["status"] }) {
  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold tracking-wide uppercase ${status === "completed" ? "bg-emerald-100 text-emerald-800" : "bg-orange-100 text-orange-800"}`}>
      {status === "completed" ? "Completed" : "Ongoing"}
    </span>
  );
}

export function ProjectCard({ project }: { project: ProjectDef }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-200 transition hover:shadow-xl">
      <div className="relative h-52">
        <Image src={project.image} alt={project.imageAlt} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />
        <span className="absolute top-3 left-3"><StatusBadge status={project.status} /></span>
        {project.imageKind === "illustration" ? (
          <span className="absolute right-3 bottom-3 rounded bg-[#0b2f4a]/85 px-2 py-1 text-[11px] font-semibold text-white">Illustration</span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-bold tracking-wider text-[#f26b1d] uppercase">{project.category} · {project.location}</p>
        <h3 className="mt-2 text-xl font-bold text-[#0b2f4a]">{project.title}</h3>
        <p className="mt-2 flex-1 text-slate-600">{project.summary}</p>
        <Link href={`/projects/${project.slug}`} className="mt-4 inline-flex items-center gap-1 font-bold text-[#0b2f4a] hover:text-[#f26b1d]">
          View project <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
