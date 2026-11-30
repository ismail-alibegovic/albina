// One viewport capture per page/width, for layout review.
import { chromium } from "playwright";
const [base = "http://localhost:3200", out = "screens"] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: process.env.PW_CHROMIUM ?? "/opt/pw-browsers/chromium" });
const shots = [
  [1440, 900, "/bs/proizvodi?family=carton", "cat-1440"],
  [390, 844, "/bs/proizvodi", "cat-390"],
  [1440, 900, "/bs/proizvodi/red-grape-1l", "pd-grape-1440"],
  [390, 844, "/bs/proizvodi/sour-cherry-apple-1l", "pd-cherry-390"],
  [1440, 900, "/en/products/junior-pineapple-200ml", "pd-junior-1440"],
  [768, 1024, "/bs", "home-768"],
  [768, 1024, "/bs/proizvodi/bitter-soda-330ml", "pd-soda-768"],
  [1440, 900, "/bs/o-nama", "about-1440"],
];
for (const [w, h, path, name] of shots) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.addInitScript(() => sessionStorage.setItem("albina-intro", "1"));
  await p.goto(base + path, { waitUntil: "networkidle" });
  await p.waitForTimeout(1800);
  await p.screenshot({ path: `${out}/${name}.png` });
  await p.close();
}
await b.close();
