// Documentation screenshots (viewport captures, 2× density) at the review widths.
import { chromium } from "playwright";
const base = process.argv[2] ?? "http://localhost:3200";
const out = "docs/screenshots";
const b = await chromium.launch({ executablePath: process.env.PW_CHROMIUM ?? "/opt/pw-browsers/chromium" });

async function shoot(width, height, name, path, prepare) {
  const p = await b.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
  await p.addInitScript(() => sessionStorage.setItem("albina-intro", "1"));
  await p.goto(base + path, { waitUntil: "networkidle" });
  await p.waitForTimeout(1800);
  if (prepare) await prepare(p);
  await p.screenshot({ path: `${out}/${width}-${name}.jpg`, type: "jpeg", quality: 78 });
  await p.close();
}
const to = (sel, extra = 0) => async (p) => {
  const y = await p.evaluate(([s, e]) => document.querySelector(s).getBoundingClientRect().top + scrollY + e * innerHeight, [sel, extra]);
  await p.evaluate((t) => window.scrollTo(0, t), y);
  await p.waitForTimeout(1600);
};
const flavour = (i) => async (p) => {
  const rail = p.getByRole("navigation", { name: /Odaberi okus|Choose a flavour/ });
  if (await rail.count()) {
    await p.evaluate(() => document.getElementById("flavours").scrollIntoView());
    await p.waitForTimeout(900);
    await rail.getByRole("button").nth(i).click();
    await p.waitForTimeout(2200);
  } else {
    await p.evaluate(() => {
      const el = document.querySelector("#flavours ul[aria-roledescription=carousel]");
      window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 90);
    });
    await p.getByRole("button", { name: /Crveno grožđe|Red Grape/ }).click();
    await p.waitForTimeout(900);
    await p.evaluate(() => window.scrollTo(0, document.querySelector("#flavours ul").getBoundingClientRect().top + scrollY - 90));
    await p.waitForTimeout(900);
  }
};

for (const [w, h] of [[390, 844], [768, 1024], [1440, 900]]) {
  await shoot(w, h, "home-1-hero", "/bs");
  await shoot(w, h, "home-2-flavours", "/bs", flavour(3));
  await shoot(w, h, "home-3-groups", "/bs", to("#ponuda", 0));
  await shoot(w, h, "home-4-story-business", "/bs", to("#story-title", -0.35));
  await shoot(w, h, "home-5-footer", "/bs", async (p) => { await p.evaluate(() => scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(1500); });
  await shoot(w, h, "catalog", "/bs/proizvodi?family=can");
  await shoot(w, h, "product-red-grape-1l", "/bs/proizvodi/red-grape-1l");
}
await shoot(1920, 1080, "home-1-hero", "/en");
await shoot(1440, 900, "product-details", "/bs/proizvodi/orange-330ml", to("main section:nth-of-type(2)", 0));
await b.close();
