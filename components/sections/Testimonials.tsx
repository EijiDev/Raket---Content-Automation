/**
 * PLACEHOLDER SLOTS ONLY. Do not add invented names, quotes, photos or numbers.
 * When real beta users give permission, add them here as { quote, name, page }.
 */
const REAL: { quote: string; name: string; page: string }[] = [];

const SLOTS = [
  "lg:col-span-3 lg:min-h-64 -rotate-1",
  "lg:col-span-2 lg:min-h-52 lg:mt-16 rotate-2",
  "lg:col-span-2 lg:min-h-52 lg:-mt-4 rotate-1",
];

export function Testimonials() {
  return (
    <section id="kwento" className="py-24 sm:py-32">
      <div className="wrap">
        <h2 className="display max-w-[16ch] text-[clamp(2.1rem,8.4vw,4.6rem)]">
          Wala pa kaming testimonials. Sadya ’yan.
        </h2>
        <p className="mt-5 max-w-[34rem] text-lg text-cream/85">
          Ayaw naming mag-imbento. Kapag may totoong beta users na kami, kwento nila ang ilalagay dito.
        </p>
        <ul className="mt-12 grid gap-6 lg:grid-cols-7">
          {REAL.length > 0
            ? REAL.map((t) => (
                <li key={t.name} className="rounded-2xl bg-charcoal p-7 lg:col-span-2">
                  <blockquote className="text-xl leading-snug">{t.quote}</blockquote>
                  <p className="mt-4 text-ash-hi">
                    {t.name}, {t.page}
                  </p>
                </li>
              ))
            : SLOTS.map((look, i) => (
                <li
                  key={look}
                  className={`flex min-h-32 items-end rounded-2xl border-[3px] border-dashed border-[#4a4a57] p-6 ${look}`}
                >
                  <p className="text-lg text-ash-hi">Nakareserba para sa beta user #{i + 1}</p>
                </li>
              ))}
        </ul>
      </div>
    </section>
  );
}
