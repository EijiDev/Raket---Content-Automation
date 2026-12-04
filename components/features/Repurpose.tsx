import { Landing } from "@/components/ui/Landing";
import { FeatureText, Sample } from "./parts";

const CLIPS = [
  { at: "04:12", to: "04:38", left: 9, width: 13, hook: "“Akala ko sunog na, ’yun pala ang sikreto.”" },
  { at: "17:05", to: "17:31", left: 38, width: 11, hook: "“Ito ang mali ng karamihan sa pandesal.”" },
  { at: "28:40", to: "29:15", left: 65, width: 14, hook: "“Magkano kita sa isang tray? Sagutin natin.”" },
  { at: "38:02", to: "38:20", left: 88, width: 9, hook: "“’Wag mong bibilhin hangga’t di mo naaamoy.”" },
];

export function Repurpose() {
  return (
    <article>
      <div className="wrap grid items-end gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <Landing name="play" className="w-44 sm:w-60 lg:w-[22rem]" />
        <FeatureText
          pain="Sayang ang mahabang content ko."
          title="Isang mahabang live, apat na clip na may hook."
          className="lg:pb-10"
        >
          <p>
            I-upload ang video. Babasahin ni Raket ang buong usapan at ituturo kung aling segundo ang sulit i-&#8288;clip, anong
            hook, at anong caption.
          </p>
        </FeatureText>
      </div>

      <div className="relative z-10 mt-10 bg-charcoal py-10 sm:py-14">
        <div className="wrap">
          <div className="flex items-baseline justify-between text-base text-ash-hi">
            <span>Baking live, 42 minuto</span>
            <span className="hidden sm:inline">42:00</span>
          </div>
          <div className="relative mt-4 h-16 rounded-xl bg-ink sm:h-20" aria-hidden>
            <div className="absolute inset-x-3 inset-y-3 opacity-60 [background:repeating-linear-gradient(90deg,var(--color-line)_0_3px,transparent_3px_9px)]" />
            {CLIPS.map((c, i) => (
              <span
                key={c.at}
                className={`slap absolute -inset-y-2 rounded-lg ${
                  i === 2 ? "bg-coral shadow-[0_5px_0_0_#b5342b]" : "bg-lime shadow-[0_5px_0_0_#7fae13]"
                }`}
                style={{ left: `${c.left}%`, width: `${c.width}%` }}
              />
            ))}
          </div>
          <ol className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {CLIPS.map((c, i) => (
              <li key={c.at} className={i % 2 ? "lg:translate-y-6" : ""}>
                <p className={`font-display text-lg font-bold ${i === 2 ? "text-coral" : "text-lime"}`}>
                  {c.at} hanggang {c.to}
                </p>
                <p className="mt-1.5 text-lg leading-snug">{c.hook}</p>
              </li>
            ))}
          </ol>
          <Sample className="mt-8 lg:mt-14" />
        </div>
      </div>
    </article>
  );
}
