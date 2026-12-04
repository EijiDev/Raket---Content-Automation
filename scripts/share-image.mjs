// Re-shoots the link preview image. Needs `npm run dev` running. Then: node scripts/share-image.mjs
import puppeteer from "puppeteer-core";
import sharp from "sharp";
import { existsSync } from "node:fs";

const executablePath = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((p) => p && existsSync(p));
const browser = await puppeteer.launch({ executablePath });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630 });
await page.setJavaScriptEnabled(false);
await page.goto(`${process.env.BASE ?? "http://localhost:3000"}/?3d=off`, { waitUntil: "load" });
await page.evaluate(async () => {
  document.body.style.cssText = "width:1200px;height:630px;overflow:hidden;background:#0B0B0F;position:relative";
  document.body.innerHTML = `
    <img src="/stills/hero.webp" style="position:absolute;right:20px;top:-62px;width:600px;max-width:none">
    <p class="display" style="position:absolute;left:64px;top:52px;font-size:34px;color:#C6FF3D;transform:rotate(-2deg)">Raket</p>
    <h1 class="display" style="position:absolute;left:64px;top:158px;font-size:92px">Ang raket<br>mo, naka-<br><span style="color:#C6FF3D">autopilot</span><br>na.</h1>`;
  await document.fonts.ready;
  await Promise.all([...document.images].map((i) => i.decode()));
});
await new Promise((r) => setTimeout(r, 300));
const png = await page.screenshot();
await sharp(png).jpeg({ quality: 84 }).toFile("app/opengraph-image.jpg");
await browser.close();
console.log("app/opengraph-image.jpg");
