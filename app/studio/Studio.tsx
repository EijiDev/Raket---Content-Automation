"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

const SceneCanvas = dynamic(() => import("@/components/three/SceneCanvas"), { ssr: false });
const noop = () => () => {};

export function Studio() {
  const search = useSyncExternalStore(noop, () => location.search, () => null);
  if (search === null) return null;
  const q = new URLSearchParams(search);
  const shot = q.get("shot") ?? "hero";
  return (
    <>
      {shot !== "hero" && <style>{"html,body{background:transparent!important}"}</style>}
      <div
        data-anchor={shot}
        style={{ position: "fixed", inset: q.get("inset") ?? "0" }}
      />
      <SceneCanvas
        quality="high"
        frozenAt={Number(q.get("t") ?? 0)}
        onLive={() => setTimeout(() => (document.title = "ready"), 1200)}
      />
    </>
  );
}
