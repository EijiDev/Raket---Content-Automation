import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="wrap flex flex-col gap-5 py-12 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="display text-3xl text-lime">{site.name}</p>
        <p className="mt-2 text-ash-hi">{site.tagline}</p>
      </div>
      <nav aria-label="Footer" className="flex flex-wrap gap-x-6">
        <Link prefetch={false} href="/privacy" className="py-2 hover:text-lime">
          Privacy Policy
        </Link>
        <Link prefetch={false} href="/#faq" className="py-2 hover:text-lime">
          FAQ
        </Link>
        <Link prefetch={false} href="/#waitlist" className="py-2 hover:text-lime">
          Waitlist
        </Link>
      </nav>
    </footer>
  );
}
