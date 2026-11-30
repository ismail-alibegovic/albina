// Mobile flavour slider: frames during a swipe, plus reduced-motion desktop view.
import { chromium, devices } from "playwright";
const [base = "http://localhost:3200", out = "screens"] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: process.env.PW_CHROMIUM ?? "/opt/pw-browsers/chromium" });
const ctx = await b.newContext({ ...devices["iPhone 13"], deviceScaleFactor: 1 });
const p = await ctx.newPage();
await p.addInitScript(() => sessionStorage.setItem("albina-intro", "1"));
await p.goto(`${base}/bs`, { waitUntil: "networkidle" });
const track = p.locator("#flavours ul[aria-roledescription=carousel]");
await track.scrollIntoViewIfNeeded();
await p.evaluate(() => window.scrollBy(0, -60));
await p.waitForTimeout(800);
await p.screenshot({ path: `${out}/sl-0.png` });
await track.evaluate((el) => el.scrollBy({ left: el.clientWidth * 0.85, behavior: "smooth" }));
for (let i = 1; i <= 3; i++) {
  await p.waitForTimeout(90);
  await p.screenshot({ path: `${out}/sl-${i}.png` });
}
await p.waitForTimeout(900);
await p.screenshot({ path: `${out}/sl-4.png` });
await p.getByRole("button", { name: "Crveno grožđe" }).click();
await p.waitForTimeout(900);
await p.screenshot({ path: `${out}/sl-5.png` });
await ctx.close();
const rm = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
const q = await rm.newPage();
await q.goto(`${base}/bs`, { waitUntil: "networkidle" });
await q.evaluate(() => document.querySelectorAll(".fx-scene")[3].scrollIntoView());
await q.waitForTimeout(500);
await q.screenshot({ path: `${out}/rm-fx.png` });
await b.close();
