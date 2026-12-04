import { Landing } from "@/components/ui/Landing";
import { FeatureText, Sample } from "./parts";

const OUT = [
  {
    app: "Facebook",
    text: "Mga mare, may bago! Ube pandesal, mainit pa. Comment “PA-ORDER” at kami na bahala sa ’yo.",
    tags: "#ubepandesal #lutongbahay",
    look: "bg-cream text-ink md:-rotate-2",
    tag: "text-ink/70",
  },
  {
    app: "TikTok",
    text: "POV: ubos na yung ube bago mag-\u20607AM",
    tags: "#fypph #panadero #smallbusinessph",
    look: "bg-lime text-ink md:ml-16 md:-mt-3 md:rotate-1",
    tag: "text-ink/75",
  },
  {
    app: "Instagram",
    text: "Purple mornings. Baked at 4AM, gone by 7.",
    tags: "#shoplocalph #ube",
    look: "bg-charcoal text-cream md:ml-6 md:-mt-3 md:-rotate-1",
    tag: "text-ash-hi",
  },
];

export function Captions() {
  return (
    <article className="wrap grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
      <div>
        <FeatureText pain="Ubos oras ko sa pag-isip ng caption." title="Isang kwento mo, tatlong caption.">
          <p>
            Sabihin mo lang kung ano’ng bago. Isusulat ni Raket ang caption para sa FB, TikTok at IG, sa boses mo, may
            hashtags na. Ikaw pa rin ang last check bago i-&#8288;post.
          </p>
        </FeatureText>

        <div className="relative z-10 mt-9 max-w-[38rem]">
          <p className="inline-flex max-w-full items-center gap-2 rounded-xl border-2 border-line bg-ink px-4 py-3 text-base">
            <span className="text-ash-hi">Ikaw:</span> bagong ube pandesal, 4AM luto
          </p>
          <ul className="mt-4 space-y-3 md:space-y-0">
            {OUT.map((o) => (
              <li
                key={o.app}
                className={`relative rounded-2xl p-5 shadow-[0_18px_30px_-12px_rgb(0_0_0/0.7)] transition-transform duration-300 hover:z-10 hover:rotate-0 ${o.look}`}
              >
                <p className="font-display text-sm font-extrabold">{o.app}</p>
                <p className="mt-1.5 text-lg leading-snug">{o.text}</p>
                <p className={`mt-1.5 text-[0.95rem] ${o.tag}`}>{o.tags}</p>
              </li>
            ))}
          </ul>
          <Sample className="mt-5" />
        </div>
      </div>
      <Landing
        name="captions"
        className="order-first mx-auto w-[min(62vw,15rem)] lg:order-none lg:w-[min(100%,25rem)]"
      />
    </article>
  );
}
