import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3107";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Anek Construction — Building Malawi with Excellence", template: "%s | Anek Construction" },
  description:
    "Anek Construction delivers civil works, building construction, steel container installations, road maintenance and supply in Malawi — on time, within budget, safely.",
  keywords: ["Anek Construction", "Malawi construction", "civil works", "NCIC", "road maintenance", "building construction", "Lilongwe"],
  openGraph: {
    type: "website",
    siteName: "Anek Construction",
    title: "Anek Construction — Building Malawi with Excellence",
    description: "Civil works, building construction, steel container installations and road maintenance across Malawi.",
    images: [{ url: "/images/hero.svg", width: 1200, height: 675, alt: "Anek Construction works illustration" }],
  },
  icons: { icon: "/images/anek-logo.png", apple: "/images/anek-logo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white font-sans text-slate-800 antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
