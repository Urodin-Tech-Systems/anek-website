import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { getCompany } from "@/lib/data";

export default async function Footer() {
  const company = await getCompany();
  return (
    <footer className="bg-[#081f33] text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/images/anek-logo.png" alt="Anek Construction logo" width={48} height={48} className="rounded-sm" />
            <span className="text-xl font-extrabold tracking-wide text-white">ANEK CONSTRUCTION</span>
          </div>
          <p className="mt-4 text-slate-300">{company.tagline}</p>
          <p className="mt-2 text-sm text-slate-400">Founded {company.founded} · {company.registration}</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="font-bold text-white">Explore</h2>
          <ul className="mt-4 space-y-2">
            {[["About", "/about"], ["Services", "/services"], ["Projects", "/projects"], ["Team", "/team"], ["Company Profile", "/company-profile"], ["Contact", "/contact"]].map(([label, href]) => (
              <li key={href}><Link href={href} className="hover:text-orange-400">{label}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-bold text-white">Contact</h2>
          <ul className="mt-4 space-y-3 text-slate-300">
            <li className="flex gap-2"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-orange-400" /> {company.address}</li>
            {company.phones.map((p) => (
              <li key={p} className="flex gap-2"><Phone className="h-5 w-5 shrink-0 text-orange-400" /><a href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-orange-400">{p}</a></li>
            ))}
            <li className="flex gap-2"><Mail className="h-5 w-5 shrink-0 text-orange-400" /><a href={`mailto:${company.email}`} className="hover:text-orange-400">{company.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-5 text-sm text-slate-400 sm:px-6">© {new Date().getFullYear()} Anek Construction. All rights reserved.</p>
      </div>
    </footer>
  );
}
