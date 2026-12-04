/** PLACEHOLDER: swap the inner block for a real <video> once the demo is recorded. */
export function Demo() {
  return (
    <section id="demo" className="relative bg-charcoal py-24 sm:py-32">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[0.7fr_1.3fr]">
        <div className="lg:relative lg:z-10 lg:-mr-32">
          <h2 className="display text-[clamp(2.2rem,9vw,4.8rem)]">Panoorin mo siyang magtrabaho.</h2>
          <p className="mt-5 max-w-[24rem] text-lg text-cream/85">
            Wala pa ang video. Kapag nasa waitlist ka, isa ka sa unang makakapanood.
          </p>
        </div>
        <div className="relative aspect-video rotate-1 rounded-[1.4rem] bg-ink outline-[3px] outline-offset-[-14px] outline-line outline-dashed">
          <div className="absolute inset-0 grid place-items-center lg:place-items-end lg:p-12">
            <p className="display -rotate-3 rounded-lg bg-cream px-5 py-3 text-lg text-ink sm:text-2xl">
              Demo video, malapit na
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
