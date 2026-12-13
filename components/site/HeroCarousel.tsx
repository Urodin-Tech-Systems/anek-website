"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProjectDef } from "@/lib/content/defaults";

export default function HeroCarousel({ projects }: { projects: ProjectDef[] }) {
  const slides = projects.filter((p) => p.featured).slice(0, 3);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || slides.length < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [paused, slides.length]);
  const current = slides[index] ?? slides[0];
  if (!current) return null;
  return (
    <section
      className="relative overflow-hidden bg-[#0b2f4a] text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured projects"
    >
      <div className="relative" aria-live="polite">
        <div className="absolute inset-0">
          <Image src={current.image} alt={current.imageAlt} fill priority sizes="100vw" className="object-cover" />
        </div>
        {/* Subtle scrim: strongest behind the copy on the left, fading out so the
            artwork stays the visual focus. Bottom fade keeps slide dots legible. */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#081f33]/90 via-[#081f33]/65 to-[#081f33]/15" aria-hidden="true" />
        {/* Extra uniform shade on small screens, where copy spans the full width */}
        <div className="absolute inset-0 bg-[#081f33]/35 sm:hidden" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#081f33]/45 to-transparent" aria-hidden="true" />
        <div className="relative flex min-h-[500px] items-center sm:min-h-[520px]">
          <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
            <div className="max-w-2xl">
              <span className="block h-1 w-12 rounded-full bg-[#f26b1d]" aria-hidden="true" />
              <h1 className="mt-5 text-4xl leading-[1.08] font-extrabold text-white sm:text-5xl lg:text-6xl">
                Building with Purpose.
                <span className="block text-[#ffa25e]">Delivering with Excellence.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-100 sm:text-lg">
                Civil works, building construction, roads and infrastructure — delivered safely,
                professionally and on time across Malawi.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f26b1d] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-black/25 transition hover:bg-[#d9550f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-base"
                >
                  Explore Our Projects
                  <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/50 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:border-white/80 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-base"
                >
                  Our Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {slides.length > 1 ? (
        <div className="absolute right-4 bottom-4 flex gap-2" role="tablist" aria-label="Featured project slides">
          {slides.map((s, i) => (
            <button key={s.slug} type="button" role="tab" aria-selected={i === index} aria-label={"Show slide " + (i + 1)} onClick={() => setIndex(i)} className={"h-2.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white " + (i === index ? "w-8 bg-[#f26b1d]" : "w-2.5 bg-white/60 hover:bg-white")} />
          ))}
        </div>
      ) : null}
    </section>
  );
}
