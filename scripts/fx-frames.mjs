// Records the flavour sequence mid-transition: small wheel steps, one frame each.
import { chromium } from "playwright";
const [base = "http://localhost:3200", out = "screens", w = "1440", h = "900"] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: process.env.PW_CHROMIUM ?? "/opt/pw-browsers/chromium" });
const p = await b.newPage({ viewport: { width: +w, height: +h } });
await p.addInitScript(() => sessionStorage.setItem("albina-intro", "1"));
await p.goto(`${base}/en`, { waitUntil: "networkidle" });
await p.waitForTimeout(1500);
const top = await p.evaluate(() => document.getElementById("flavours").getBoundingClientRect().top + scrollY);
await p.evaluate((y) => window.scrollTo(0, y), top);
await p.waitForTimeout(800);
for (let i = 0; i < 8; i++) {
  await p.mouse.wheel(0, +h * 0.16);
  await p.waitForTimeout(260);
  await p.screenshot({ path: `${out}/fx-${i}.png` });
}
await b.close();
