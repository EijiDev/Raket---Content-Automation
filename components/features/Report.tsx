import { Landing } from "@/components/ui/Landing";
import { FeatureText, Sample } from "./parts";

export function Report() {
  return (
    <article className="wrap grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
      <FeatureText
        pain="Hindi ko alam kung ano ang gumagana."
        title="Lingguhang report na parang chat lang ng kaibigan."
      >
        <p>
          Walang graph na kailangan mong i-&#8288;decode. Ilang linya lang tuwing linggo: ano ang gumana, ano ang hindi, at ano
          ang gagawin mo sa susunod.
        </p>
      </FeatureText>
      <div className="relative z-10">
        <div className="relative -rotate-2 rounded-[0.4rem] bg-cream p-7 pb-12 text-ink shadow-[0_30px_50px_-20px_rgb(0_0_0/0.9)] sm:p-11 sm:pb-16">
          <p className="font-display text-xl font-extrabold sm:text-2xl">Lunes na! Ito ang nangyari.</p>
          <div className="mt-5 space-y-4 text-lg leading-relaxed">
            <p>
              Pinakamaraming nag-message sa{" "}
              <mark className="bg-lime px-1 text-ink">video kung saan hinihiwa mo ang tinapay</mark>. Yung puro larawan,
              halos walang pumansin.
            </p>
            <p>Mas buhay ang page mo tuwing 6 hanggang 8 ng umaga. Tulog ang lahat pagkatapos ng tanghalian.</p>
            <p className="font-semibold">
              Subukan ngayong linggo: dalawang hiwa video, i-&#8288;post bago mag-&#8288;7AM, at ilagay ang presyo sa unang linya.
            </p>
          </div>
          <Landing name="heart" className="absolute right-0 -bottom-20 w-36 sm:-bottom-24 sm:w-52 xl:-right-12" />
        </div>
        <Sample className="mt-8" />
      </div>
    </article>
  );
}
