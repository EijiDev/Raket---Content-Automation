"use client";

import { useState } from "react";
import { Landing } from "@/components/ui/Landing";
import { FeatureText, Sample } from "./parts";

type Kind = "benta" | "kwento" | "aliw";

const IDEAS: [Kind, string][] = [
  ["kwento", "Paano nagsimula ang tinapay mo"],
  ["aliw", "POV: 3AM, gising na ang panadero"],
  ["benta", "Bagong flavor: ube pandesal"],
  ["aliw", "Kumakagat bago mag-selfie. Sino ka dito?"],
  ["kwento", "Isang araw sa kusina, 15 segundo"],
  ["benta", "Payday box: 24 piraso"],
  ["aliw", "Poll: matcha o cheese sa susunod?"],
  ["kwento", "Bakit 4AM ka nagluluto"],
  ["benta", "Pre-order para sa weekend"],
  ["aliw", "Tunog ng crust. Headphones on"],
  ["kwento", "Unang suki mo, sino siya?"],
  ["benta", "Libreng delivery sa malapit"],
  ["aliw", "Ranking ng palaman, pinaka-kontrobersyal"],
  ["kwento", "Pagkakamali mo noong unang buwan"],
  ["benta", "Huling araw ng payday box"],
  ["kwento", "Paano i-reheat nang hindi tumitigas"],
  ["aliw", "Kapag may nag-HM pero nasa caption na"],
  ["benta", "Merienda set para sa opisina"],
  ["kwento", "Saan galing ang ube mo"],
  ["aliw", "Duet: ipakita ang kape mo"],
  ["benta", "Bundle: pandesal at kape"],
  ["kwento", "Sagot sa 3 laging tanong"],
  ["aliw", "Time-lapse ng masa"],
  ["benta", "Order cutoff reminder"],
  ["kwento", "Salamat post para sa mga suki"],
  ["aliw", "Guess the flavor, pikit mata"],
  ["benta", "Sweldo na: double ube"],
  ["kwento", "Noon at ngayon: ang packaging mo"],
  ["aliw", "Bloopers ng buwan"],
  ["benta", "Sneak peek ng susunod na flavor"],
];

const LOOK: Record<Kind, string> = {
  benta: "bg-lime text-ink",
  kwento: "bg-cream text-ink",
  aliw: "bg-line text-cream",
};
const LABEL: Record<Kind, string> = { benta: "Benta", kwento: "Kwento", aliw: "Aliw" };

export function Calendar() {
  const [day, setDay] = useState(2);
  const [kind, idea] = IDEAS[day];

  return (
    <article className="wrap">
      <div className="relative grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <FeatureText pain="Wala akong maisip na i-&#8288;post." title="Alam mo na ang ipo-post mo hanggang katapusan.">
          <p>
            Sabihin mo ang niche mo. Bubuuin ni Raket ang 30 araw na plano: may benta, may kwento, may pang-aliw. Pumili
            ka lang ng araw.
          </p>
        </FeatureText>
        <Landing
          name="calendar"
          className="w-40 justify-self-end sm:w-56 lg:absolute lg:-right-4 lg:-bottom-32 lg:w-[19rem]"
        />
      </div>

      <div className="relative z-10 mt-8 grid gap-6 lg:mt-12 lg:grid-cols-[1fr_20rem] lg:items-end">
        <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-10 sm:gap-2">
          {IDEAS.map(([k, text], i) => (
            <button
              key={text}
              type="button"
              aria-label={`Araw ${i + 1}: ${text}`}
              aria-pressed={day === i}
              onClick={() => setDay(i)}
              className={`aspect-square rounded-xl font-display text-sm font-bold transition-transform duration-150 hover:-translate-y-1 active:translate-y-0.5 sm:text-base ${LOOK[k]} ${
                day === i ? "z-10 scale-110 -rotate-6 outline-4 outline-coral" : ""
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="lg:pl-4">
          <p className="text-base font-semibold text-ash-hi">
            Araw {day + 1}, {LABEL[kind]}
          </p>
          <p className="display mt-2 min-h-[2.3em] text-2xl leading-[1.12] lg:min-h-[4.5em]">{idea}</p>
          <Sample className="mt-2" />
        </div>
      </div>
    </article>
  );
}
