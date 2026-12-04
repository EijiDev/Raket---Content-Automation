import { PLANS, type Plan } from "@/lib/pricing";

function Price({ plan }: { plan: Plan }) {
  if (plan.price === null) {
    return <p className={`text-base font-semibold ${plan.featured ? "text-ink/75" : "text-ash-hi"}`}>Presyo: iaanunsyo pa</p>;
  }
  return (
    <p className="font-display text-2xl font-extrabold">
      ₱{plan.price.toLocaleString("en-PH")}
      <span className="font-sans text-base font-medium"> kada buwan</span>
    </p>
  );
}

/** Three signboards of different sizes, stacked like jeepney route boards. */
export function Pricing() {
  return (
    <section id="pricing" className="py-24 sm:py-36">
      <div className="wrap">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="display text-[clamp(2.2rem,9vw,5.5rem)]">Saan ka bababa?</h2>
          <p className="max-w-[26rem] text-lg text-cream/85">
            Tatlong plan, depende sa laki ng raket mo. Ang waitlist ang unang makakaalam ng presyo.
          </p>
        </div>

        <p className="mt-8 w-fit rotate-1 rounded-xl bg-cream px-5 py-3 text-lg leading-snug font-bold text-ink sm:text-xl">
          Founding member discount para sa unang 50 sa waitlist.
        </p>

        <ul className="mt-12 space-y-5 sm:mt-14">
          {PLANS.map((plan, i) => (
            <li
              key={plan.name}
              className={`rise relative rounded-[1.4rem] border-[5px] p-6 sm:p-9 ${
                plan.featured
                  ? "on-lime z-10 -rotate-1 border-ink bg-lime text-ink outline-[5px] outline-lime lg:mr-[3%] lg:ml-[3%] lg:p-12"
                  : `border-line bg-charcoal ${i === 0 ? "lg:mr-[22%]" : "lg:ml-[22%]"}`
              }`}
            >
              {plan.featured && (
                <p className="absolute -top-6 right-5 rotate-3 rounded-lg bg-coral px-3.5 py-2 font-display text-sm font-extrabold text-ink sm:text-base">
                  Swak sa karamihan
                </p>
              )}
              <div className="grid gap-6 md:grid-cols-[1fr_1.1fr] md:gap-10">
                <div>
                  <h3
                    className={`display ${
                      plan.featured ? "text-[clamp(3rem,14vw,6.5rem)]" : "text-[clamp(2.2rem,9vw,3.9rem)]"
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <p className="mt-2 max-w-[22rem] text-lg leading-snug">{plan.blurb}</p>
                  <div className="mt-4">
                    <Price plan={plan} />
                  </div>
                </div>
                <div className="flex flex-col justify-between gap-6">
                  <ul className="space-y-2.5 text-lg">
                    {plan.items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span
                          aria-hidden
                          className={`mt-[0.55em] size-2.5 shrink-0 rotate-45 ${plan.featured ? "bg-ink" : "bg-lime"}`}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a href="#waitlist" className={`press self-start ${plan.featured ? "press-ink" : "press-dark"}`}>
                    Sumali para sa {plan.name}
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
