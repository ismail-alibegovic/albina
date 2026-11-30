// Captures the intro sequence, the reduced-motion fallback and the no-JS render.
import { chromium } from "playwright";
const base = process.argv[2] ?? "http://localhost:3200";
const out = process.argv[3] ?? "screens";
const b = await chromium.launch({ executablePath: process.env.PW_CHROMIUM ?? "/opt/pw-browsers/chromium" });

// 1. intro frames
let p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto(`${base}/bs`, { waitUntil: "domcontentloaded" });
for (const t of [300, 900, 1500, 2300]) {
  await p.waitForTimeout(t === 300 ? 300 : 600);
  await p.screenshot({ path: `${out}/intro-${t}.png` });
}
await p.close();

// 2. reduced motion: flavour scenes stack, nothing hidden
let ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
p = await ctx.newPage();
await p.goto(`${base}/en`, { waitUntil: "networkidle" });
const rm = await p.evaluate(() => ({
  intro: document.documentElement.classList.contains("show-intro"),
  enhanced: document.querySelector(".fx")?.classList.contains("is-enhanced"),
  sceneHeights: [...document.querySelectorAll(".fx-scene")].map((s) => Math.round(s.getBoundingClientRect().height)),
  heroLineTransform: getComputedStyle(document.querySelector("#hero-title .split-inner")).transform,
}));
console.log("reduced-motion", JSON.stringify(rm));
await p.evaluate(() => document.querySelectorAll(".fx-scene")[3].scrollIntoView());
await p.waitForTimeout(500);
await p.screenshot({ path: `${out}/reduced-fx.png` });
await ctx.close();

// 3. no JavaScript at all
ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
p = await ctx.newPage();
await p.goto(`${base}/en`, { waitUntil: "load" });
await p.waitForTimeout(800);
await p.screenshot({ path: `${out}/nojs-hero.png` });
await p.evaluate(() => window.scrollTo(0, 1800));
await p.screenshot({ path: `${out}/nojs-fx.png` });
console.log("nojs h1:", await p.textContent("h1"));
await b.close();
