"use client";

import { useState } from "react";

const PAINS = [
  "Ubos oras ko sa pag-isip ng caption.",
  "Wala akong maisip na i-\u2060post.",
  "Sayang ang mahabang content ko.",
  "Nawawala ang benta dahil late ako mag-\u2060reply.",
  "Nagkakagulo ang orders ko.",
  "Hindi ko alam kung ano ang gumagana.",
];

function verdict(n: number) {
  if (n === 0) return "I-tap ang lahat ng totoo sa ’yo.";
  if (n <= 2) return `${n} sa 6. Kaya pa, pero nakakapagod na.`;
  if (n <= 4) return `${n} sa 6. Hindi ka tamad. Kulang ka lang sa tao.`;
  return `${n} sa 6. Pang-buong team na ’yang ginagawa mo mag-isa.`;
}

export function Problem() {
  const [on, setOn] = useState<boolean[]>(() => PAINS.map(() => false));
  const count = on.filter(Boolean).length;

  return (
    <section id="problem" className="relative pt-24 pb-24 sm:pt-36 sm:pb-40">
      <div className="wrap">
        <div className="over-3d">
          <h2 className="display text-[clamp(2.4rem,11vw,6rem)]">Ikaw ba ’to?</h2>
          <ul className="mt-10 sm:mt-14">
            {PAINS.map((pain, i) => (
              <li key={pain} className="border-t-2 border-line last:border-b-2">
                <button
                  type="button"
                  aria-pressed={on[i]}
                  onClick={() => setOn((v) => v.map((x, n) => (n === i ? !x : x)))}
                  className="group relative flex w-full items-center justify-between gap-4 py-5 text-left sm:py-6"
                >
                  <span
                    className={`text-[1.35rem] leading-tight font-semibold transition-[transform,color] duration-300 sm:text-3xl md:text-[2.4rem] md:tracking-tight ${
                      on[i] ? "text-lime md:translate-x-4" : "text-cream md:group-hover:translate-x-4"
                    }`}
                  >
                    {pain}
                  </span>
                  <span
                    aria-hidden
                    className={`display shrink-0 rounded-lg border-[3px] px-2.5 py-1.5 text-xs transition-all duration-200 sm:px-4 sm:py-2 sm:text-lg ${
                      on[i]
                        ? "scale-105 -rotate-6 border-lime bg-lime text-ink"
                        : "border-line text-ash-hi group-hover:border-ash"
                    }`}
                  >
                    Ako ’to
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-6 sm:mt-10 sm:min-h-16 sm:flex-row sm:items-center sm:justify-between">
            <p aria-live="polite" className="max-w-[30ch] text-xl leading-snug font-semibold sm:text-2xl">
              {verdict(count)}
            </p>
            {count > 0 && (
              <a href="#features" className="press press-dark self-start sm:self-auto">
                Paano ’to aayusin ni Raket
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
