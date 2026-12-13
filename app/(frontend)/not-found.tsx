import Link from "next/link";
import { PageHeader } from "@/components/site/ui";

export default function NotFound() {
  return (
    <>
      <PageHeader kicker="404" title="Page not found" intro="The page you requested could not be found. It may have been moved, or the address may be incorrect." />
      <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <Link href="/" className="inline-block rounded-lg bg-[#f26b1d] px-6 py-3 font-bold text-white hover:bg-[#d9550f]">Return to homepage</Link>
      </section>
    </>
  );
}
