// Usage: node scripts/shots.mjs <url> <outPrefix> <width> <height> <steps> [stepPx] [--intro]
import { chromium } from "playwright";
const [url, out, w = "1440", h = "900", steps = "8", stepPx = "", flag = ""] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM ?? "/opt/pw-browsers/chromium" });
const page = await browser.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
if (flag !== "--intro") await page.addInitScript(() => { try { sessionStorage.setItem("albina-intro", "1"); } catch {} });
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(flag === "--intro" ? 600 : 2200);
const H = await page.evaluate(() => document.documentElement.scrollHeight);
const step = stepPx ? +stepPx : Math.floor((H - +h) / (+steps - 1));
for (let i = 0; i < +steps; i++) {
  if (i > 0) {
    // wheel in small increments so Lenis + ScrollTrigger behave like a real visitor
    for (let k = 0; k < 10; k++) { await page.mouse.wheel(0, step / 10); await page.waitForTimeout(40); }
    await page.waitForTimeout(1400);
  }
  await page.screenshot({ path: `${out}-${String(i).padStart(2, "0")}.png` });
}
console.log("height", H, "errors", JSON.stringify(errors.slice(0, 8)));
await browser.close();
