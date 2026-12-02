// Documentation screenshots (viewport captures, 2× density) at the review widths.
import { chromium } from "playwright";
const base = process.argv[2] ?? "http://localhost:3200";
const out = "docs/screenshots";
const b = await chromium.launch({ executablePath: process.env.PW_CHROMIUM ?? "/opt/pw-browsers/chromium" });

async function shoot(width, height, name, path, prepare) {
  const p = await b.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
  await p.goto(base + path, { waitUntil: "networkidle" });
  await p.waitForTimeout(1600);
  if (prepare) await prepare(p);
  await p.screenshot({ path: `${out}/${width}-${name}.jpg`, type: "jpeg", quality: 78 });
  await p.close();
}
// approach a section gradually so scroll-linked reveals play as for a visitor
const to = (sel, extra = 0) => async (p) => {
  const y = await p.evaluate(([s, e]) => document.querySelector(s).getBoundingClientRect().top + scrollY + e * innerHeight, [sel, extra]);
  for (let k = 1; k <= 8; k++) { await p.evaluate(([t, f]) => window.scrollTo(0, t * f), [y, k / 8]); await p.waitForTimeout(60); }
  await p.waitForTimeout(1500);
};
const pickCan = (name) => async (p) => {
  await to("#cans")(p);
  await p.locator("#cans").getByRole("button", { name, exact: true }).click();
  await p.waitForTimeout(900);
};

for (const [w, h, loc] of [[390, 844, "bs"], [768, 1024, "en"], [1440, 900, "en"]]) {
  await shoot(w, h, "home-1-hero", `/${loc}`);
  await shoot(w, h, "home-2-range", `/${loc}`, to("#range-title", -0.1));
  await shoot(w, h, "home-3-cartons", `/${loc}`, to("#cartons"));
  await shoot(w, h, "home-4-cans", `/${loc}`, pickCan(loc === "bs" ? "Crveno grožđe" : "Red Grape"));
  await shoot(w, h, "home-5-junior", `/${loc}`, to("#junior"));
  await shoot(w, h, "home-6-bitter-soda", `/${loc}`, to("#bitter-soda"));
  await shoot(w, h, "home-7-story-business", `/${loc}`, to("#story-title", -0.25));
}
await shoot(1920, 1080, "home-1-hero", "/bs");
await shoot(1440, 900, "catalog", "/bs/proizvodi?family=can");
await shoot(1440, 900, "product-red-grape-1l", "/bs/proizvodi/red-grape-1l");
await shoot(390, 844, "catalog", "/bs/proizvodi");
await b.close();
