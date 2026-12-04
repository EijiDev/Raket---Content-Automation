import Link from "next/link";

const LINKS = [
  ["/#features", "Features"],
  ["/#pricing", "Pricing"],
  ["/#faq", "FAQ"],
];

export function Nav() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-22 before:bg-linear-to-b sm:before:h-28 before:from-ink before:from-35% before:to-transparent">
      <div className="wrap flex items-center justify-between pt-3 sm:pt-5">
        <Link
            prefetch={false}
          href="/#top"
          className="display pointer-events-auto -rotate-2 py-2 text-2xl text-lime transition-transform hover:rotate-2"
        >
          Raket
        </Link>
        <nav
          aria-label="Pangunahing menu"
          className="pointer-events-auto flex items-center gap-1 rounded-2xl bg-charcoal p-1.5 text-[0.95rem] font-medium"
        >
          {LINKS.map(([href, label]) => (
            <Link
            prefetch={false}
              key={href}
              href={href}
              className="hidden rounded-xl px-4 py-2.5 transition-colors hover:bg-line md:block"
            >
              {label}
            </Link>
          ))}
          <Link
            prefetch={false}
            href="/#waitlist"
            className="rounded-xl bg-cream px-4 py-2.5 font-bold text-ink transition-colors hover:bg-lime"
          >
            Sumali
          </Link>
        </nav>
      </div>
    </header>
  );
}
