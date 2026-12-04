import * as THREE from "three";
import { mergeGeometries, toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import glyphData from "./glyphs.json";

export const C = {
  ink: "#0B0B0F",
  charcoal: "#17171E",
  lime: "#C6FF3D",
  coral: "#FF5A4E",
  cream: "#F5F0E6",
} as const;

type Glyph = { w: number; h: number; c: (string | number)[][] };
const glyphs = glyphData as unknown as Record<string, Glyph>;

export function roundedRect(w: number, h: number, r: number) {
  const x = w / 2;
  const y = h / 2;
  const s = new THREE.Shape();
  s.moveTo(-x + r, -y);
  s.lineTo(x - r, -y);
  s.absarc(x - r, -y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x, y - r);
  s.absarc(x - r, y - r, r, 0, Math.PI / 2, false);
  s.lineTo(-x + r, y);
  s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(-x, -y + r);
  s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}

let detail = 1;
/** Lower on phones: fewer triangles to build and draw, same silhouette. */
export function setDetail(v: number) {
  detail = v;
}
const steps = (n: number) => Math.max(2, Math.round(n * detail));

/** Extrude with fat rounded edges and smooth normals: reads as clay or plastic. */
export function puff(
  shape: THREE.Shape | THREE.Shape[],
  depth: number,
  bevel: number,
  segments = 6,
  curveSegments = 18,
  grow = false,
) {
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    // grow: the bevel adds to the outline, so thin tips stay clean
    bevelOffset: grow ? 0 : -bevel,
    bevelSegments: steps(segments),
    curveSegments: steps(curveSegments),
  });
  geo.translate(0, 0, -depth / 2);
  return toCreasedNormals(geo, 0.7);
}

function glyphShapes(text: string, size: number) {
  const path = new THREE.ShapePath();
  for (const [op, ...v] of glyphs[text].c) {
    const n = (v as number[]).map((a) => a * size);
    if (op === "M") path.moveTo(n[0], n[1]);
    else if (op === "L") path.lineTo(n[0], n[1]);
    else if (op === "Q") path.quadraticCurveTo(n[0], n[1], n[2], n[3]);
    else if (op === "C") path.bezierCurveTo(n[0], n[1], n[2], n[3], n[4], n[5]);
  }
  return path.toShapes();
}

export function lettering(text: string, width: number, depth: number) {
  const size = width / glyphs[text].w;
  const geo = new THREE.ExtrudeGeometry(glyphShapes(text, size), {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.012,
    bevelSegments: detail < 1 ? 1 : 2,
    curveSegments: steps(6),
  });
  return toCreasedNormals(geo, 0.6);
}

export function heartShape(s: number) {
  const h = new THREE.Shape();
  h.moveTo(0.06 * s, -0.86 * s);
  h.quadraticCurveTo(0, -0.92 * s, -0.06 * s, -0.86 * s);
  h.bezierCurveTo(-0.5 * s, -0.5 * s, -1.02 * s, -0.12 * s, -1.02 * s, 0.36 * s);
  h.bezierCurveTo(-1.02 * s, 0.72 * s, -0.76 * s, 0.92 * s, -0.48 * s, 0.92 * s);
  h.bezierCurveTo(-0.26 * s, 0.92 * s, -0.08 * s, 0.74 * s, 0, 0.48 * s);
  h.bezierCurveTo(0.08 * s, 0.74 * s, 0.26 * s, 0.92 * s, 0.48 * s, 0.92 * s);
  h.bezierCurveTo(0.76 * s, 0.92 * s, 1.02 * s, 0.72 * s, 1.02 * s, 0.36 * s);
  h.bezierCurveTo(1.02 * s, -0.12 * s, 0.5 * s, -0.5 * s, 0.06 * s, -0.86 * s);
  return h;
}

/** Little curved tail for the chat bubble; meant to be puffed with grow. */
export function tailShape() {
  const s = new THREE.Shape();
  s.moveTo(-0.62, -0.2);
  s.lineTo(-0.1, -0.2);
  s.quadraticCurveTo(-0.28, -0.62, -0.72, -0.78);
  s.quadraticCurveTo(-0.8, -0.8, -0.76, -0.72);
  s.quadraticCurveTo(-0.6, -0.5, -0.62, -0.2);
  return s;
}

export function tagShape() {
  const s = new THREE.Shape();
  s.moveTo(-0.62, -1.02);
  s.lineTo(0.62, -1.02);
  s.quadraticCurveTo(0.82, -1.02, 0.82, -0.82);
  s.lineTo(0.82, 0.42);
  s.quadraticCurveTo(0.82, 0.54, 0.72, 0.63);
  s.lineTo(0.16, 1.08);
  s.quadraticCurveTo(0, 1.2, -0.16, 1.08);
  s.lineTo(-0.72, 0.63);
  s.quadraticCurveTo(-0.82, 0.54, -0.82, 0.42);
  s.lineTo(-0.82, -0.82);
  s.quadraticCurveTo(-0.82, -1.02, -0.62, -1.02);
  const hole = new THREE.Path();
  hole.absarc(0, 0.66, 0.15, 0, Math.PI * 2, true);
  s.holes.push(hole);
  return s;
}

export function triangleShape(r: number) {
  const s = new THREE.Shape();
  s.moveTo(-0.5 * r, -0.82 * r);
  s.quadraticCurveTo(-0.5 * r, -1 * r, -0.3 * r, -0.9 * r);
  s.lineTo(0.92 * r, -0.14 * r);
  s.quadraticCurveTo(1.08 * r, 0, 0.92 * r, 0.14 * r);
  s.lineTo(-0.3 * r, 0.9 * r);
  s.quadraticCurveTo(-0.5 * r, 1 * r, -0.5 * r, 0.82 * r);
  s.closePath();
  return s;
}

/** A grid of little day tiles, minus one that gets its own colour. */
export function dayTiles(skip: number) {
  const parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 12; i++) if (i !== skip) parts.push(dayTile(i));
  return mergeGeometries(parts);
}

export function dayTile(i: number) {
  const g = puff(roundedRect(0.29, 0.26, 0.08), 0.04, 0.03, 3, 5);
  g.translate(-0.57 + (i % 4) * 0.38, 0.12 - Math.floor(i / 4) * 0.345, 0);
  return g;
}
