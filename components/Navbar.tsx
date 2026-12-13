"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/team", label: "Team" },
  { href: "/company-profile", label: "Company Profile" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));
  return (
    <header className="sticky top-0 z-50 bg-[#0b2f4a] text-white shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3" aria-label="Anek Construction home">
          <Image src="/images/anek-logo.png" alt="Anek Construction logo" width={44} height={44} className="rounded-sm" priority />
          <span className="leading-tight">
            <span className="block text-lg font-extrabold tracking-wide">ANEK</span>
            <span className="block text-[10px] font-bold tracking-[0.3em] text-orange-400">CONSTRUCTION</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={isActive(l.href) ? "page" : undefined} className={`rounded-md px-3 py-2 text-sm font-semibold transition hover:bg-white/10 ${isActive(l.href) ? "bg-[#f26b1d]" : ""}`}>
              {l.label}
            </Link>
          ))}
        </nav>
        <button type="button" className="rounded-md p-2 hover:bg-white/10 lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open ? (
        <nav id="mobile-nav" className="border-t border-white/10 bg-[#0b2f4a] px-4 py-3 lg:hidden" aria-label="Mobile">
          <ul className="space-y-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} aria-current={isActive(l.href) ? "page" : undefined} className={`block rounded-md px-3 py-2.5 font-semibold hover:bg-white/10 ${isActive(l.href) ? "bg-[#f26b1d]" : ""}`}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
