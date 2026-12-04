import * as THREE from "three";

const W = 540;
const H = 1166;

/** Sample captions from one made-up bakery, so it is clearly an example. */
const SCRIPT = [
  { app: "FACEBOOK", text: "Mga mare, may bago! Ube pandesal, mainit pa.", tags: "#ubepandesal" },
  { app: "TIKTOK", text: "POV: ubos na yung ube bago mag-7AM", tags: "#fypph #panadero" },
  { app: "INSTAGRAM", text: "Purple mornings. Baked at 4AM, gone by 7.", tags: "#shoplocalph" },
];

const TYPE = 0.065;
const HOLD = 2.6;

/** Draws the phone screen: a caption that types itself, one app at a time. */
export class PhoneScreen {
  readonly texture: THREE.CanvasTexture;
  private ctx: CanvasRenderingContext2D;
  private font: string;
  private last = "";

  constructor() {
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    this.ctx = canvas.getContext("2d")!;
    const family = getComputedStyle(document.documentElement)
      .getPropertyValue("--font-unbounded")
      .trim();
    this.font = family || "sans-serif";
    this.texture = new THREE.CanvasTexture(canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = 4;
    this.texture.generateMipmaps = false;
    this.texture.minFilter = THREE.LinearFilter;
    this.update(0);
  }

  /** Redraw only when something visible changed; that keeps uploads cheap. */
  update(t: number) {
    const lens = SCRIPT.map((s) => s.text.length * TYPE + HOLD);
    let local = t % lens.reduce((a, b) => a + b, 0);
    let i = 0;
    while (local > lens[i]) local -= lens[i++];
    const line = SCRIPT[i];
    const typed = Math.min(line.text.length, Math.floor(local / TYPE));
    const done = typed >= line.text.length;
    const blink = done ? Math.floor(t * 2) % 2 : 1;
    const key = `${i}/${typed}/${blink}`;
    if (key === this.last) return;
    this.last = key;
    this.draw(line.app, line.text, typed, line.tags, done, blink === 1);
    this.texture.needsUpdate = true;
  }

  private draw(app: string, text: string, typed: number, tags: string, done: boolean, caret: boolean) {
    const c = this.ctx;
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#D6FF6B");
    g.addColorStop(0.45, "#C6FF3D");
    g.addColorStop(1, "#A9E61C");
    c.fillStyle = g;
    c.fillRect(0, 0, W, H);

    c.fillStyle = "#0B0B0F";
    this.pill(W / 2 - 74, 30, 148, 40, 20);

    // which app this caption is for
    c.font = `700 25px ${this.font}`;
    const label = c.measureText(app).width + 48;
    this.pill(44, 130, label, 58, 29);
    c.fillStyle = "#C6FF3D";
    c.textBaseline = "middle";
    c.fillText(app, 68, 160);

    // the caption. Wrap the full text first so words never jump lines mid-typing.
    c.fillStyle = "#0B0B0F";
    c.font = `800 54px ${this.font}`;
    c.textBaseline = "alphabetic";
    const lines = this.wrap(text, W - 88);
    let left = typed;
    let x = 44;
    let y = 290;
    lines.forEach((line, n) => {
      const part = line.slice(0, Math.max(0, left));
      if (left > 0 || n === 0) {
        y = 290 + n * 72;
        c.fillText(part, 44, y);
        x = 44 + c.measureText(part).width;
      }
      left -= line.length + 1;
    });
    if (caret) c.fillRect(x + 8, y - 46, 14, 58);

    if (done) {
      c.font = `600 27px ${this.font}`;
      c.globalAlpha = 0.72;
      c.fillText(tags, 44, 290 + lines.length * 72 + 10);
      c.globalAlpha = 1;
    }

    // post button
    c.fillStyle = "#0B0B0F";
    this.pill(44, H - 168, W - 88, 112, 40);
    c.fillStyle = done ? "#C6FF3D" : "#6C7A44";
    c.font = `800 34px ${this.font}`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(done ? "I-post na" : "Nagsusulat…", W / 2, H - 110);
    c.textAlign = "left";
  }

  private wrap(text: string, max: number) {
    const out: string[] = [];
    let line = "";
    for (const word of text.split(" ")) {
      const next = line ? `${line} ${word}` : word;
      if (this.ctx.measureText(next).width > max && line) {
        out.push(line);
        line = word;
      } else line = next;
    }
    out.push(line);
    return out;
  }

  private pill(x: number, y: number, w: number, h: number, r: number) {
    this.ctx.beginPath();
    this.ctx.roundRect(x, y, w, h, r);
    this.ctx.fill();
  }

  dispose() {
    this.texture.dispose();
  }
}
