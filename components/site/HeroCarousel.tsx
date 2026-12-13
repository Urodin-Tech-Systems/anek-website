"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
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
      aria-roledescription="carousel"
      aria-label="Featured projects"
    >
      <div className="relative h-[420px] sm:h-[480px]" aria-live="polite">
        <Image src={current.image} alt={current.imageAlt} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#081f33]/90 via-[#081f33]/55 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
            <p className="text-sm font-bold tracking-[0.2em] text-orange-400 uppercase">Anek Construction · Est. 2008</p>
            <h1 className="mt-4 max-w-2xl text-4xl leading-tight font-extrabold sm:text-6xl">Building Malawi with excellence</h1>
            <p className="mt-4 max-w-xl text-lg text-slate-100">{current.title} — {current.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-[#f26b1d] font-bold text-white hover:bg-[#d9550f]"><Link href="/contact">Request a quote</Link></Button>
              <Button asChild size="lg" variant="outline" className="border-white bg-transparent text-white hover:bg-white/10"><Link href={`/projects/${current.slug}`}>View featured project</Link></Button>
            </div>
            {current.imageKind === "illustration" ? <p className="mt-4 text-xs text-slate-300">Hero artwork is an original illustration.</p> : null}
          </div>
        </div>
      </div>
      {slides.length > 1 ? (
        <div className="absolute right-4 bottom-4 flex gap-2" role="tablist" aria-label="Featured project slides">
          {slides.map((s, i) => (
            <button key={s.slug} type="button" role="tab" aria-selected={i === index} aria-label={`Show ${s.title}`} onClick={() => setIndex(i)} className={`h-2.5 rounded-full transition-all ${i === index ? "w-8 bg-[#f26b1d]" : "w-2.5 bg-white/60 hover:bg-white"}`} />
          ))}
        </div>
      ) : null}
    </section>
  );
}
