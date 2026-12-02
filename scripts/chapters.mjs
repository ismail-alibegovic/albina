// Viewport capture of the hero and each homepage chapter at one width.
import { chromium } from "playwright";
const [base = "http://localhost:3200", out = "screens", w = "1440", h = "900", path = "/en"] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: process.env.PW_CHROMIUM ?? "/opt/pw-browsers/chromium" });
const p = await b.newPage({ viewport: { width: +w, height: +h } });
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
await p.goto(base + path, { waitUntil: "networkidle" });
await p.waitForTimeout(1500);
await p.screenshot({ path: `${out}/${w}-0-hero.png` });
for (const [i, id] of ["range-title", "cartons", "cans", "junior", "bitter-soda", "story-title"].entries()) {
  const y = await p.evaluate((s) => document.getElementById(s).getBoundingClientRect().top + scrollY - (s.endsWith("title") ? 120 : 0), id);
  // approach gradually so scroll-linked animations run as they would for a visitor
  const from = await p.evaluate(() => scrollY);
  for (let k = 1; k <= 8; k++) { await p.evaluate((t) => window.scrollTo(0, t), from + ((y - from) * k) / 8); await p.waitForTimeout(60); }
  await p.waitForTimeout(1400);
  await p.screenshot({ path: `${out}/${w}-${i + 1}-${id}.png` });
}
console.log(JSON.stringify({ errors, overflow: await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), pins: await p.evaluate(() => document.querySelectorAll(".pin-spacer").length) }));
await b.close();
