import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, CtaBand, ProjectCard } from "@/components/site/ui";
import { getProjects } from "@/lib/data";

export const metadata: Metadata = { title: "Projects", description: "Anek Construction project portfolio — completed and ongoing civil, building, container and roads projects in Malawi." };

export default async function Projects({ searchParams }: { searchParams: Promise<{ status?: string; category?: string }> }) {
  const { status, category } = await searchParams;
  const all = await getProjects();
  const categories = [...new Set(all.map((p) => p.category))];
  const filtered = all.filter((p) => (!status || p.status === status) && (!category || p.category === category));
  const chip = (label: string, href: string, active: boolean) => (
    <Link key={label} href={href} aria-current={active ? "true" : undefined} className={`rounded-full px-4 py-2 text-sm font-bold ring-1 transition ${active ? "bg-[#f26b1d] text-white ring-[#f26b1d]" : "bg-white text-[#0b2f4a] ring-slate-300 hover:ring-[#f26b1d]"}`}>{label}</Link>
  );
  return (
    <>
      <PageHeader kicker="Portfolio" title="Our projects" intro="Explore Anek Construction's completed and ongoing projects across Malawi." />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by status">
          <span className="mr-1 text-sm font-bold text-slate-500">Status:</span>
          {chip("All", "/projects", !status && !category)}
          {chip("Completed", "/projects?status=completed", status === "completed")}
          {chip("Ongoing", "/projects?status=ongoing", status === "ongoing")}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
          <span className="mr-1 text-sm font-bold text-slate-500">Category:</span>
          {categories.map((c) => chip(c, `/projects?category=${encodeURIComponent(c)}`, category === c))}
        </div>
        {filtered.length ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => <ProjectCard key={p.slug} project={p} />)}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl bg-[#f7f2e7] p-10 text-center">
            <h2 className="text-xl font-bold text-[#0b2f4a]">No projects match this filter</h2>
            <p className="mt-2 text-slate-600">Try another status or category.</p>
            <Link href="/projects" className="mt-4 inline-block font-bold text-[#f26b1d] underline">View all projects</Link>
          </div>
        )}
      </section>
      <CtaBand title="Have a project in mind?" />
    </>
  );
}
