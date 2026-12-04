"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import type { Quality } from "./stage";

const SceneCanvas = dynamic(() => import("./SceneCanvas"), { ssr: false });

type NetworkInfo = { saveData?: boolean; effectiveType?: string };

/** Decide if this device should get the live 3D, or keep the still images. */
function pickQuality(): Quality | null {
  if (new URLSearchParams(location.search).get("3d") === "off") return null;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return null;

  const nav = navigator as Navigator & { connection?: NetworkInfo; deviceMemory?: number };
  if (nav.connection?.saveData) return null;
  if (nav.connection?.effectiveType && nav.connection.effectiveType !== "4g") return null;
  if (nav.deviceMemory && nav.deviceMemory < 4) return null;
  if (nav.hardwareConcurrency && nav.hardwareConcurrency < 4) return null;

  return matchMedia("(pointer: coarse)").matches || innerWidth < 900 ? "lite" : "high";
}

/**
 * Refuses browsers that can only fake 3D in software (too slow to be nice).
 * Creating a WebGL context is slow, so only ask right before we need it.
 */
function hasRealGpu() {
  const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  return !!gl;
}

const WAKE_ON = ["touchstart", "scroll", "pointerdown", "keydown"] as const;

export function SceneLoader() {
  const [quality, setQuality] = useState<Quality | null>(null);

  useEffect(() => {
    let idle = 0;
    let timer = 0;
    let wake: (() => void) | null = null;
    const stopListening = () => wake && WAKE_ON.forEach((e) => window.removeEventListener(e, wake!));
    const start = () => {
      const q = pickQuality();
      if (!q) return;
      const go = () => {
        stopListening();
        if (hasRealGpu()) setQuality(q);
      };
      const later = () => {
        idle = typeof requestIdleCallback === "function" ? requestIdleCallback(go, { timeout: 2500 }) : window.setTimeout(go, 300);
      };
      if (q === "high") {
        timer = window.setTimeout(later, 150);
        return;
      }
      // Phones: the 3D is ~250 KB, so do not spend anyone's mobile data until they
      // touch or scroll, or have stayed a while. The still image shows until then.
      wake = () => {
        stopListening();
        clearTimeout(timer);
        later();
      };
      WAKE_ON.forEach((e) => window.addEventListener(e, wake!, { passive: true, once: true }));
      timer = window.setTimeout(wake, 8000);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      stopListening();
      clearTimeout(timer);
      if (typeof cancelIdleCallback === "function") cancelIdleCallback(idle);
      else clearTimeout(idle);
      delete document.documentElement.dataset.scene;
    };
  }, []);

  const onLive = useCallback(() => {
    document.documentElement.dataset.scene = "live";
  }, []);
  const onGiveUp = useCallback(() => {
    delete document.documentElement.dataset.scene;
    setQuality(null);
  }, []);

  return quality ? <SceneCanvas quality={quality} onLive={onLive} onGiveUp={onGiveUp} /> : null;
}
