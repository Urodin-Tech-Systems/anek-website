import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader, CtaBand } from "@/components/site/ui";
import { getTeam } from "@/lib/data";

export const metadata: Metadata = { title: "Team", description: "Meet the Anek Construction leadership and professional team." };

export default async function Team() {
  const team = await getTeam();
  return (
    <>
      <PageHeader kicker="People" title="Our team" intro="The leadership and professionals behind Anek Construction's delivery across Malawi." />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => (
            <article key={m.name} className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-slate-200">
              <div className="relative mx-auto h-36 w-36 overflow-hidden rounded-full ring-4 ring-[#f26b1d]/30">
                <Image src={m.image} alt={`${m.name} — placeholder visual, photograph to be replaced`} fill sizes="144px" className="object-cover" />
              </div>
              <h2 className="mt-5 text-xl font-bold text-[#0b2f4a]">{m.name}</h2>
              <p className="font-semibold text-[#f26b1d]">{m.role}</p>
              <p className="mt-3 text-slate-600">{m.bio}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 text-sm text-slate-500">Placeholder visuals are clearly labelled and can be replaced with approved photographs through the CMS media library.</p>
      </section>
      <CtaBand />
    </>
  );
}
