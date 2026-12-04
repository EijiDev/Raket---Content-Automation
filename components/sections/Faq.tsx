const FAQ = [
  {
    q: "Safe ba ang account ko?",
    a: "Official APIs lang ng Meta at TikTok ang gagamitin namin. Hindi namin hihingin ang password mo, at pwede mong putulin ang access anytime sa settings ng FB, IG o TikTok. Walang auto-follow, auto-like o scraping, dahil ’yan ang nakaka-ban.",
  },
  {
    q: "Kailangan ko bang marunong mag-\u2060code?",
    a: "Hindi. Kung kaya mong mag-\u2060post at mag-\u2060reply sa comment, kaya mo ’to. Sa Pro, kami na ang mag-\u2060se-setup.",
  },
  {
    q: "Pwede bang GCash?",
    a: "Oo. Tumatanggap ng GCash, Maya, at card. Sa ngayon, waitlist pa lang, kaya walang babayaran.",
  },
  {
    q: "Pwede ko bang i-cancel anytime?",
    a: "Oo. Buwanan ang plan, walang lock-in, at pwede kang mag-\u2060cancel anytime.",
  },
  {
    q: "AI ba ang magsusulat ng captions ko?",
    a: "Oo, AI ang gagawa ng draft, pero ikaw ang mag-a-approve bago ma-post. Kapag kailangan itong lagyan ng AI label ayon sa rules ng Meta o TikTok, lalagyan namin.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="pb-24 sm:pb-36">
      <div className="wrap grid gap-10 lg:grid-cols-[0.6fr_1fr] lg:gap-20">
        <h2 className="display text-[clamp(2.2rem,9vw,4.6rem)] lg:sticky lg:top-28 lg:self-start">
          Mga tanong mo, sinagot na.
        </h2>
        <div className="border-t-2 border-line">
          {FAQ.map((f) => (
            <details key={f.q} name="faq" className="group border-b-2 border-line">
              <summary className="flex list-none items-center justify-between gap-5 py-5 text-xl font-semibold transition-colors hover:text-lime sm:py-6 sm:text-2xl [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden
                  className="relative size-9 shrink-0 rounded-lg bg-charcoal transition-all duration-200 group-open:rotate-45 group-open:bg-coral group-open:text-ink before:absolute before:inset-x-2.5 before:top-1/2 before:h-[3px] before:-translate-y-1/2 before:bg-current after:absolute after:inset-y-2.5 after:left-1/2 after:w-[3px] after:-translate-x-1/2 after:bg-current"
                />
              </summary>
              <p className="max-w-[38rem] pb-7 text-lg leading-relaxed text-cream/85">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
