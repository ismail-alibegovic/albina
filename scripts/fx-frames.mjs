// Records the flavour sequence while it moves: small wheel steps, frames taken
// mid-motion (not after settling), plus a "stop mid-transition" check.
import { chromium } from "playwright";
const [base = "http://localhost:3200", out = "screens", w = "1440", h = "900", path = "/bs"] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: process.env.PW_CHROMIUM ?? "/opt/pw-browsers/chromium" });
const p = await b.newPage({ viewport: { width: +w, height: +h } });
await p.addInitScript(() => sessionStorage.setItem("albina-intro", "1"));
await p.goto(`${base}${path}`, { waitUntil: "networkidle" });
await p.waitForTimeout(1200);
const top = await p.evaluate(() => document.getElementById("flavours").getBoundingClientRect().top + scrollY);
await p.evaluate((y) => window.scrollTo(0, y), top);
await p.waitForTimeout(900);
for (let i = 0; i < 12; i++) {
  await p.mouse.wheel(0, +h * 0.07);
  await p.waitForTimeout(110);
  await p.screenshot({ path: `${out}/mid-${String(i).padStart(2, "0")}.png` });
}
// stop in the middle of a hand-over and let go
await p.waitForTimeout(1600);
await p.screenshot({ path: `${out}/mid-settled.png` });
// fast scroll through
for (let i = 0; i < 6; i++) await p.mouse.wheel(0, +h * 0.5);
await p.waitForTimeout(120);
await p.screenshot({ path: `${out}/fast-during.png` });
await p.waitForTimeout(1600);
await p.screenshot({ path: `${out}/fast-settled.png` });
// scroll back up quickly
for (let i = 0; i < 6; i++) await p.mouse.wheel(0, -h * 0.45);
await p.waitForTimeout(1600);
await p.screenshot({ path: `${out}/up-settled.png` });
const state = await p.evaluate(() => ({ y: scrollY, active: [...document.querySelectorAll("[aria-current=step]")].map((e) => e.textContent) }));
console.log(JSON.stringify(state));
await b.close();
