"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Stage, type Quality } from "./stage";

type Props = {
  quality: Quality;
  /** Fixed moment + no movement: used only to shoot the fallback stills. */
  frozenAt?: number;
  onLive?: () => void;
  /** Called when the device cannot keep up, so we go back to the stills. */
  onGiveUp?: () => void;
};

/** Give the page a moment, so taps and scrolling stay smooth while we load. */
const breathe = () =>
  new Promise<void>((done) => {
    if (typeof requestIdleCallback === "function") requestIdleCallback(() => done(), { timeout: 200 });
    else setTimeout(done, 16);
  });

function World({ quality, frozenAt, onReady }: { quality: Quality; frozenAt?: number; onReady: () => void }) {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const size = useThree((s) => s.size);
  const [stage, setStage] = useState<Stage | null>(null);

  useEffect(() => {
    let alive = true;
    let made: Stage | null = null;
    const family = getComputedStyle(document.documentElement).getPropertyValue("--font-unbounded").trim();
    // The phone screen is drawn with the brand font, so wait for it.
    document.fonts
      .load(`800 54px ${family}`)
      .catch(() => [])
      .then(async () => {
        if (!alive) return;
        const next = new Stage(quality, { time: frozenAt, frozen: frozenAt !== undefined });
        made = next;
        await breathe();
        await next.build(breathe);
        if (!alive) return;
        next.light(gl, scene);
        await breathe();
        if (alive) setStage(next);
      });
    return () => {
      alive = false;
      made?.dispose();
    };
  }, [gl, scene, quality, frozenAt]);

  useLayoutEffect(() => {
    stage?.resize(camera, size.width, size.height);
  }, [stage, camera, size]);

  useEffect(() => {
    if (!stage) return;
    let alive = true;
    stage.update(0, size.width, size.height);
    // Compile shaders off the main path so scrolling does not hitch.
    gl.compileAsync(scene, camera).then(() => alive && onReady());
    return () => {
      alive = false;
    };
    // run once per stage
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  // Cursor on desktop, tilt on phones that allow it without a permission pop-up.
  useEffect(() => {
    if (!stage || frozenAt !== undefined) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      stage.setTilt((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    };
    let base: number | null = null;
    const tilt = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      base ??= e.beta;
      stage.setTilt(
        THREE.MathUtils.clamp(e.gamma / 28, -1, 1),
        THREE.MathUtils.clamp((e.beta - base) / 28, -1, 1),
      );
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("deviceorientation", tilt, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("deviceorientation", tilt);
    };
  }, [stage, frozenAt]);

  useFrame((_, dt) => stage?.update(dt, size.width, size.height));

  return stage ? <primitive object={stage.root} /> : null;
}

export default function SceneCanvas({ quality, frozenAt, onLive, onGiveUp }: Props) {
  const [ready, setReady] = useState(false);
  const [near, setNear] = useState(true);
  const [maxDpr, setMaxDpr] = useState(quality === "high" ? 1.75 : 1.5);
  const strikes = useRef(0);

  // Stop drawing once the last 3D landing spot has scrolled away. Saves battery.
  useEffect(() => {
    const zone = document.querySelector("[data-scene-zone]");
    if (!zone) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "20% 0px" });
    io.observe(zone);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (ready) onLive?.();
  }, [ready, onLive]);

  return (
    <div
      aria-hidden
      style={{
        position: "fixed",
        inset: "0 0 auto 0",
        height: "100lvh",
        zIndex: 20,
        pointerEvents: "none",
        opacity: ready ? 1 : 0,
        visibility: near ? "visible" : "hidden",
        transition: frozenAt === undefined ? "opacity .45s ease" : "none",
      }}
    >
      <Canvas
        frameloop={ready && near ? "always" : "never"}
        dpr={[1, maxDpr]}
        shadows="percentage"
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance", stencil: false }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.NeutralToneMapping;
          gl.setClearColor(0x000000, 0);
        }}
        style={{ pointerEvents: "none" }}
      >
        {frozenAt === undefined && (
          <PerformanceMonitor
            ms={300}
            iterations={8}
            bounds={() => [26, 120]}
            onDecline={() => {
              strikes.current += 1;
              if (strikes.current === 1) setMaxDpr(1);
              if (strikes.current >= 3) onGiveUp?.();
            }}
          />
        )}
        <World quality={quality} frozenAt={frozenAt} onReady={() => setReady(true)} />
      </Canvas>
    </div>
  );
}
