import { Landing } from "@/components/ui/Landing";

export function Hero() {
  return (
    <section id="top" className="relative overflow-x-clip lg:min-h-svh">
      <div className="wrap relative pt-25 sm:pt-32 lg:flex lg:min-h-svh lg:items-center lg:pt-20">
        <div className="over-3d lg:max-w-[46rem]">
          <h1 className="display text-[clamp(2.7rem,13.2vw,6rem)] lg:text-[clamp(4rem,6.9vw,7rem)]">
            <span className="block">Ang raket</span>
            <span className="block">mo, naka-</span>
            <span className="block text-lime">autopilot</span>
            <span className="block">na.</span>
          </h1>
          <p className="mt-6 max-w-[30rem] text-lg leading-snug text-cream/90 sm:text-xl">
            Captions, content calendar, sagot sa “HM po?”, at listahan ng orders. Isang app para sa
            Facebook, TikTok at Instagram mo.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href="#waitlist" className="press text-base">
              Sumali sa waitlist
            </a>
            <a
              href="#features"
              className="py-3 font-semibold underline decoration-coral decoration-[3px] underline-offset-[6px] transition-[text-underline-offset] hover:underline-offset-[10px]"
            >
              Tingnan kung paano
            </a>
          </div>
        </div>

        <div className="pointer-events-none -mx-[14vw] -mt-10 flex justify-center sm:mx-0 lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:items-center xl:right-4">
          <Landing
            name="hero"
            preload
            className="w-[114vw] shrink-0 sm:w-[38rem] lg:w-[min(76svh,48vw)]"
          />
        </div>
      </div>
    </section>
  );
}
