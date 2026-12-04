"use client";

import { domMin, LazyMotion, useMotionValue, useScroll, useTransform, type MotionValue } from "motion/react";
import * as m from "motion/react-m";
import { useRef, useSyncExternalStore } from "react";
import { Sample } from "./parts";

const ROWS = [
  { raw: "sis 2 box ube sabado ha", who: "Jen", item: "Ube, 2 box", when: "Sab", state: "Bagong order", from: [-12, -40, -9] },
  { raw: "bayad na po gcash!! check nyo", who: "Mark", item: "Classic, 1 box", when: "Biy", state: "Bayad na", from: [14, 60, 7] },
  { raw: "pwede palit cheese yung akin?", who: "Aira", item: "Cheese, 1 box", when: "Sab", state: "Nagpalit", from: [-4, 30, 12] },
  { raw: "nasan na po order ko :(", who: "Dodong", item: "Ube, 3 box", when: "Ngayon", state: "Ipadala na", from: [26, -70, -11] },
  { raw: "same order last week pls", who: "Baby", item: "Classic, 4 box", when: "Lin", state: "Bagong order", from: [-12, 40, 6] },
  { raw: "reserve nyo muna ako 1 ube", who: "Kim", item: "Ube, 1 box", when: "Sab", state: "Reserved", from: [12, -30, -5] },
];

type RowData = (typeof ROWS)[number];

function Row({ row, i, p }: { row: RowData; i: number; p: MotionValue<number> }) {
  const a = 0.12 + i * 0.045;
  const b = a + 0.3;
  const x = useTransform(p, [a, b], [`${row.from[0]}%`, "0%"]);
  const y = useTransform(p, [a, b], [row.from[1], 0]);
  const rotate = useTransform(p, [a, b], [row.from[2], 0]);
  const raw = useTransform(p, [b, b + 0.09], [1, 0]);
  const clean = useTransform(p, [b + 0.03, b + 0.13], [0, 1]);

  return (
    <m.li style={{ x, y, rotate }} className="relative h-14 sm:h-16">
      <m.p
        aria-hidden
        style={{ opacity: raw }}
        className="absolute inset-y-0 left-[8%] flex w-fit items-center rounded-3xl rounded-bl-md bg-[#34343f] px-5 text-base whitespace-nowrap shadow-[0_14px_24px_-10px_rgb(0_0_0/0.8)] sm:text-lg"
      >
        {row.raw}
      </m.p>
      <m.div
        style={{ opacity: clean }}
        className="absolute inset-0 grid grid-cols-[4.4rem_1fr_auto] items-center gap-2 border-b-2 border-line text-base sm:grid-cols-[8rem_1fr_6rem_10rem] sm:text-lg"
      >
        <span className="truncate font-semibold">{row.who}</span>
        <span className="truncate text-cream/90">{row.item}</span>
        <span className="hidden text-cream/90 sm:block">{row.when}</span>
        <span
          className={`justify-self-end rounded-lg px-2.5 py-1 text-sm font-bold text-ink sm:text-base ${
            row.state === "Ipadala na" ? "bg-coral" : "bg-lime"
          }`}
        >
          {row.state}
        </span>
      </m.div>
    </m.li>
  );
}

/** The board itself. p runs 0 (messy inbox) to 1 (clean table). */
function Board({ p }: { p: MotionValue<number> }) {
  const before = useTransform(p, [0.3, 0.5], [1, 0]);
  const after = useTransform(p, [0.62, 0.76], [0, 1]);
  const afterY = useTransform(p, [0.62, 0.76], [18, 0]);
  return (
    <div className="mx-auto max-w-[56rem]">
      <div className="relative mb-6 h-12 sm:h-16">
        <m.p style={{ opacity: before }} className="display absolute left-0 text-3xl text-coral sm:text-5xl">
          Inbox mo
        </m.p>
        <m.p style={{ opacity: after, y: afterY }} className="display absolute left-0 text-3xl text-lime sm:text-5xl">
          Orders mo
        </m.p>
      </div>
      <ul>
        {ROWS.map((row, i) => (
          <Row key={row.who} row={row} i={i} p={p} />
        ))}
      </ul>
      <Sample className="mt-5" />
    </div>
  );
}

const QUERY = "(prefers-reduced-motion: reduce)";
const subscribe = (fn: () => void) => {
  const q = matchMedia(QUERY);
  q.addEventListener("change", fn);
  return () => q.removeEventListener("change", fn);
};

export default function OrdersBoard() {
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const finished = useMotionValue(1);
  const still = useSyncExternalStore(subscribe, () => matchMedia(QUERY).matches, () => false);

  return (
    <LazyMotion features={domMin} strict>
      <div ref={track} className="relative h-full">
        <div className="sticky top-0 flex h-svh items-center overflow-x-clip motion-reduce:static motion-reduce:h-auto motion-reduce:py-10">
          <div className="wrap">
            <Board key={still ? "still" : "scroll"} p={still ? finished : scrollYProgress} />
          </div>
        </div>
      </div>
    </LazyMotion>
  );
}
