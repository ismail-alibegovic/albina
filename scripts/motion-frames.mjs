// Captures homepage animations mid-flight: hero entrance, carton reveal,
// a can flavour switch, the Junior fan while scrolling, and the soda bubbles.
import { chromium } from "playwright";
const [base = "http://localhost:3200", out = "screens", w = "1440", h = "900", path = "/en"] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: process.env.PW_CHROMIUM ?? "/opt/pw-browsers/chromium" });
const p = await b.newPage({ viewport: { width: +w, height: +h } });
await p.goto(base + path, { waitUntil: "domcontentloaded" });
for (const t of [150, 450, 900]) { await p.waitForTimeout(t === 150 ? 150 : t - 150 * (t === 450 ? 1 : 3)); await p.screenshot({ path: `${out}/${w}-hero-${t}.png` }); }
await p.waitForLoadState("networkidle");
const at = async (id, frac = 0) => p.evaluate(([s, f]) => document.getElementById(s).getBoundingClientRect().top + scrollY + f * innerHeight, [id, frac]);
// carton reveal: jump just past the trigger and shoot while it plays
await p.evaluate((y) => window.scrollTo(0, y), await at("cartons", -0.35));
for (const t of [120, 420, 1300]) { await p.waitForTimeout(t === 120 ? 120 : 300); await p.screenshot({ path: `${out}/${w}-cartons-${t}.png` }); }
// cans: switch flavour, frames during the transition
await p.evaluate((y) => window.scrollTo(0, y), await at("cans", 0.02));
await p.waitForTimeout(1500);
await p.getByRole("button", { name: /Red Grape|Crveno grožđe/ }).click();
for (const t of [60, 180, 320, 700]) { await p.waitForTimeout(t === 60 ? 60 : t === 180 ? 120 : t === 320 ? 140 : 380); await p.screenshot({ path: `${out}/${w}-cans-${t}.png` }); }
// junior fan at three scroll positions
const jy = await at("junior", 0);
for (const [i, f] of [-0.75, -0.45, 0].entries()) {
  await p.evaluate((y) => window.scrollTo(0, y), jy + f * +h);
  await p.waitForTimeout(900);
  await p.screenshot({ path: `${out}/${w}-junior-${i}.png` });
}
await b.close();
