import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader, CtaBand } from "@/components/site/ui";
import { getServices } from "@/lib/data";

export const metadata: Metadata = { title: "Services", description: "Civil works, building construction, steel container installations, road maintenance and supply and installation in Malawi." };

export default async function Services() {
  const services = await getServices();
  return (
    <>
      <PageHeader kicker="What we do" title="Our services" intro="Delivering innovative, reliable and high-quality construction solutions across Malawi." />
      <section className="mx-auto max-w-7xl space-y-14 px-4 py-16 sm:px-6">
        {services.map((s, i) => (
          <div key={s.slug} className={`grid items-center gap-8 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
            <div className="relative h-72 overflow-hidden rounded-2xl shadow-md">
              <Image src={s.image} alt={s.imageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div>
              <h2 className="text-3xl font-extrabold text-[#0b2f4a]">{s.title}</h2>
              <p className="mt-3 text-lg text-slate-600">{s.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {s.includes.map((inc) => <li key={inc} className="rounded-full bg-[#f7f2e7] px-3 py-1 text-sm font-semibold text-[#0b2f4a] ring-1 ring-orange-200">{inc}</li>)}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={`/services/${s.slug}`} className="inline-flex items-center gap-1 rounded-lg bg-[#0b2f4a] px-5 py-2.5 font-bold text-white hover:bg-[#f26b1d]">Service details <ArrowRight className="h-4 w-4" /></Link>
                <Link href="/contact" className="inline-flex items-center rounded-lg border-2 border-[#0b2f4a] px-5 py-2.5 font-bold text-[#0b2f4a] hover:border-[#f26b1d] hover:text-[#f26b1d]">Request this service</Link>
              </div>
            </div>
          </div>
        ))}
      </section>
      <CtaBand title="Need a reliable construction partner?" text="Let's discuss your project and deliver excellence together." />
    </>
  );
}
