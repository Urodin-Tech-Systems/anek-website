import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock, Navigation } from "lucide-react";
import { PageHeader, CtaBand } from "@/components/site/ui";
import ContactForm from "@/components/site/ContactForm";
import { getCompany } from "@/lib/data";

export const metadata: Metadata = { title: "Contact", description: "Contact Anek Construction in Lilongwe, Malawi — phone, email, directions and enquiry form." };

export default async function Contact() {
  const company = await getCompany();
  const embedSrc = `https://www.google.com/maps?q=${company.latitude},${company.longitude}&z=17&output=embed`;
  return (
    <>
      <PageHeader kicker="Get in touch" title="Contact us" intro="We are ready to help with project enquiries, quotations and support." />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-extrabold text-[#0b2f4a]">Our office</h2>
          <ul className="mt-5 space-y-4 text-slate-700">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#f26b1d]" /><span>Anek Construction<br />{company.address}</span></li>
            {company.phones.map((p) => (
              <li key={p} className="flex gap-3"><Phone className="h-5 w-5 shrink-0 text-[#f26b1d]" /><a href={`tel:${p.replace(/\s/g, "")}`} className="font-semibold hover:text-[#f26b1d]">{p}</a></li>
            ))}
            <li className="flex gap-3"><Mail className="h-5 w-5 shrink-0 text-[#f26b1d]" /><a href={`mailto:${company.email}`} className="font-semibold hover:text-[#f26b1d]">{company.email}</a></li>
            <li className="flex gap-3"><Clock className="h-5 w-5 shrink-0 text-[#f26b1d]" />{company.hours}</li>
          </ul>
          <a href={company.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0b2f4a] px-5 py-2.5 font-bold text-white hover:bg-[#f26b1d]">
            <Navigation className="h-4 w-4" /> Get directions
          </a>
          <div className="mt-8 overflow-hidden rounded-2xl ring-1 ring-slate-200">
            <iframe title="Map showing Anek Construction location in Lilongwe" src={embedSrc} className="h-72 w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-slate-200 sm:p-8 lg:col-span-3">
          <h2 className="text-2xl font-extrabold text-[#0b2f4a]">Send a message / request a quote</h2>
          <p className="mt-2 text-slate-600">Enquiries are stored securely and emailed to the Anek team. We reply during office hours.</p>
          <div className="mt-6"><ContactForm /></div>
        </div>
      </section>
      <CtaBand title="Prefer to talk?" text={`Call ${company.phones.join(" or ")} during office hours.`} />
    </>
  );
}
