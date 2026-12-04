// Re-shoots the fallback images from the real 3D scene.
// Needs `npm run dev` running in another terminal. Then: npm run stills
import puppeteer from "puppeteer-core";
import sharp from "sharp";
import { existsSync } from "node:fs";

const base = process.env.BASE ?? "http://localhost:3000";
const chrome = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((p) => p && existsSync(p));

const shots = [
  { name: "hero", w: 960, h: 1200, clear: false, t: 2.9 },
  { name: "captions", w: 640, h: 1000, clear: true, t: 2.9 },
  ...["chat", "calendar", "tag", "play", "heart"].map((name) => ({ name, w: 560, h: 560, clear: true, t: 1 })),
];

const only = process.argv.slice(2);
const browser = await puppeteer.launch({
  executablePath: chrome,
  args: ["--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
});
for (const s of shots.filter((x) => !only.length || only.includes(x.name))) {
  const page = await browser.newPage();
  page.on("pageerror", (e) => console.error(s.name, e.message));
  await page.setViewport({ width: s.w, height: s.h, deviceScaleFactor: 1 });
  await page.goto(`${base}/studio?shot=${s.name}&t=${s.t}`, { waitUntil: "load" });
  await page.waitForFunction(() => document.title === "ready", { timeout: 60000 });
  const png = await page.screenshot({ omitBackground: s.clear });
  const img = sharp(png);
  const out = `public/stills/${s.name}.webp`;
  const info = await img.webp({ quality: s.name === "hero" ? 76 : 82, alphaQuality: 80 }).toFile(out);
  console.log(out, Math.round(info.size / 1024) + " KB");
  await page.close();
}
await browser.close();
