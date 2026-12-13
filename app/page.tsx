import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, HardHat, Building2, Container, Route, Package } from "lucide-react";
import HeroCarousel from "@/components/site/HeroCarousel";
import { CtaBand, ProjectCard } from "@/components/site/ui";
import { getCompany, getProjects, getServices, getTestimonials } from "@/lib/data";

export const metadata: Metadata = {
  title: "Anek Construction — Building Malawi with Excellence",
  description: "Civil works, building construction, steel container installations, road maintenance and supply across Malawi since 2008.",
};

const icons = [HardHat, Building2, Container, Route, Package];

export default async function Home() {
  const [company, projects, services, testimonials] = await Promise.all([getCompany(), getProjects(), getServices(), getTestimonials()]);
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  return (
    <>
      <HeroCarousel projects={projects} />

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold tracking-[0.2em] text-[#f26b1d] uppercase">Who we are</p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#0b2f4a] sm:text-4xl">Malawi construction, delivered safely and on time</h2>
            <p className="mt-4 text-lg text-slate-600">
              Founded in {company.founded}, Anek Construction provides civil engineering and building solutions across
          Malawi — {company.registration.replace("Registered", "registered")}
            </p>
            <ul className="mt-6 space-y-3">
              {["On-time, on-budget delivery without compromising safety", "Civil, building, container and roads expertise under one roof", "Local knowledge of Malawi's infrastructure and communities"].map((t) => (
                <li key={t} className="flex gap-2 text-slate-700"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#f26b1d]" />{t}</li>
              ))}
            </ul>
            <Link href="/about" className="mt-8 inline-flex items-center gap-1 font-bold text-[#0b2f4a] hover:text-[#f26b1d]">About Anek Construction <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="relative h-80 overflow-hidden rounded-2xl shadow-lg">
            <Image src="/images/about.svg" alt="Illustration of Anek Construction building and civil works" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-[#f7f2e7]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold tracking-[0.2em] text-[#f26b1d] uppercase">What we do</p>
              <h2 className="mt-2 text-3xl font-extrabold text-[#0b2f4a]">Our services</h2>
            </div>
            <Link href="/services" className="inline-flex items-center gap-1 font-bold text-[#0b2f4a] hover:text-[#f26b1d]">All services <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => {
              const Icon = icons[i % icons.length];
              return (
                <Link key={s.slug} href={`/services/${s.slug}`} className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:shadow-lg">
                  <span className="inline-flex rounded-xl bg-[#0b2f4a] p-3 text-white"><Icon className="h-6 w-6" /></span>
                  <h3 className="mt-4 text-xl font-bold text-[#0b2f4a] group-hover:text-[#f26b1d]">{s.title}</h3>
                  <p className="mt-2 text-slate-600">{s.short}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold tracking-[0.2em] text-[#f26b1d] uppercase">Portfolio</p>
              <h2 className="mt-2 text-3xl font-extrabold text-[#0b2f4a]">Featured projects</h2>
            </div>
            <Link href="/projects" className="inline-flex items-center gap-1 font-bold text-[#0b2f4a] hover:text-[#f26b1d]">All projects <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featured.map((p) => <ProjectCard key={p.slug} project={p} />)}
          </div>
        </div>
      </section>

      <section className="bg-[#0b2f4a] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold tracking-[0.2em] text-orange-400 uppercase">Our mission</p>
            <p className="mt-3 text-2xl leading-snug font-semibold">{company.mission}</p>
          </div>
          <div>
            <p className="text-sm font-bold tracking-[0.2em] text-orange-400 uppercase">Our vision</p>
            <p className="mt-3 text-2xl leading-snug font-semibold">{company.vision}</p>
          </div>
        </div>
      </section>

      {testimonials.length ? (
        <section className="bg-[#f7f2e7]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
            <h2 className="text-3xl font-extrabold text-[#0b2f4a]">What partners say</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {testimonials.map((t, i) => (
                <figure key={i} className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
                  <blockquote className="text-lg text-slate-700">“{t.quote}”</blockquote>
                  <figcaption className="mt-3 font-bold text-[#0b2f4a]">{t.attribution}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand />
    </>
  );
}
