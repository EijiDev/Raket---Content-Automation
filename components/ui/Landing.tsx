import Image from "next/image";

const sizes: Record<string, [number, number]> = {
  hero: [960, 1200],
  captions: [640, 1000],
};

/**
 * A spot where a 3D object lands. Shows the still image until (or unless) the
 * live scene takes over. See components/three/stage.ts.
 */
export function Landing({
  name,
  className = "",
  preload = false,
}: {
  name: "hero" | "captions" | "chat" | "calendar" | "tag" | "play" | "heart";
  className?: string;
  preload?: boolean;
}) {
  const [w, h] = sizes[name] ?? [560, 560];
  return (
    <div data-anchor={name} className={className} style={{ aspectRatio: `${w} / ${h}` }} aria-hidden>
      <Image
        src={`/stills/${name}.webp`}
        alt=""
        width={w}
        height={h}
        unoptimized
        preload={preload}
        fetchPriority={preload ? "high" : undefined}
        loading={preload ? undefined : "lazy"}
        className={`still size-full object-contain ${name === "hero" ? "" : "still-float"}`}
      />
    </div>
  );
}
