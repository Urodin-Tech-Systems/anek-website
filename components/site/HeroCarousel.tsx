"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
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
    <section className="relative overflow-hidden bg-[#0b2f4a]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-roledescription="carousel" aria-label="Featured projects">
      <div className="relative h-[420px] sm:h-[480px]" aria-live="polite">
        <Image src={current.image} alt={current.imageAlt} fill priority sizes="100vw" className="object-cover" />
      </div>
      {slides.length > 1 ? (
        <div className="absolute right-4 bottom-4 flex gap-2" role="tablist" aria-label="Featured project slides">
          {slides.map((s, i) => (
            <button key={s.slug} type="button" role="tab" aria-selected={i === index} aria-label={"Show slide " + (i + 1)} onClick={() => setIndex(i)} className={"h-2.5 rounded-full transition-all " + (i === index ? "w-8 bg-[#f26b1d]" : "w-2.5 bg-white/60 hover:bg-white")} />
          ))}
        </div>
      ) : null}
    </section>
  );
}
