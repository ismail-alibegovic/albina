// Documentation screenshots at every target breakpoint (viewport captures, 2× density).
import { chromium } from "playwright";
const base = process.argv[2] ?? "http://localhost:3200";
const out = "docs/screenshots";
const b = await chromium.launch({ executablePath: process.env.PW_CHROMIUM ?? "/opt/pw-browsers/chromium" });

async function shoot(width, height, name, path, prepare) {
  const p = await b.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
  await p.addInitScript(() => sessionStorage.setItem("albina-intro", "1"));
  await p.goto(base + path, { waitUntil: "networkidle" });
  await p.waitForTimeout(2200);
  if (prepare) await prepare(p);
  await p.screenshot({ path: `${out}/${width}-${name}.jpg`, type: "jpeg", quality: 78 });
  await p.close();
}
const scrollTo = (sel, extra = 0) => async (p) => {
  const y = await p.evaluate(([s, e]) => document.querySelector(s).getBoundingClientRect().top + scrollY + e * innerHeight, [sel, extra]);
  for (let i = 0; i < 12; i++) {
    await p.evaluate((t) => window.scrollTo(0, scrollY + (t - scrollY) / 2), y);
    await p.waitForTimeout(60);
  }
  await p.evaluate((t) => window.scrollTo(0, t), y);
  await p.waitForTimeout(1800);
};

const sizes = [[375, 812], [390, 844], [768, 1024], [1024, 768], [1440, 900], [1920, 1080]];
for (const [w, h] of sizes) {
  await shoot(w, h, "home-hero", "/bs");
  await shoot(w, h, "home-flavour-sequence", "/en", scrollTo("#flavours", 2.7));
  await shoot(w, h, "product-sour-cherry-apple", "/en/products/sour-cherry-apple-1l");
}
for (const [w, h] of [[1440, 900], [390, 844]]) {
  await shoot(w, h, "home-brand-wall", "/en", scrollTo("section[aria-label]", 0.4));
  await shoot(w, h, "home-cans", "/en", scrollTo(".pf-cans", 0.15));
  await shoot(w, h, "home-junior", "/bs", scrollTo(".pf-juniors", 0));
  await shoot(w, h, "home-explorer", "/en", scrollTo("#explorer", 0));
  await shoot(w, h, "home-bitter-soda", "/en", scrollTo("#soda-title", -0.25));
  await shoot(w, h, "home-business", "/bs", scrollTo("#business", 0.05));
  await shoot(w, h, "footer", "/en", async (p) => { await p.evaluate(() => scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(1500); });
  await shoot(w, h, "about", "/en/about");
  await shoot(w, h, "contact", "/bs/kontakt");
}
await b.close();
