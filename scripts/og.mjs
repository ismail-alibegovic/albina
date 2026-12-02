// Captures the live hero as the Open Graph image (1200×630).
import { chromium } from "playwright";
const base = process.argv[2] ?? "http://localhost:3200";
const b = await chromium.launch({ executablePath: process.env.PW_CHROMIUM ?? "/opt/pw-browsers/chromium" });
const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await p.addInitScript(() => sessionStorage.setItem("albina-intro", "1"));
await p.goto(`${base}/en`, { waitUntil: "networkidle" });
await p.waitForTimeout(2600);
await p.addStyleTag({ content: "header, .hx-ui { display: none !important; }" });
await p.screenshot({ path: "public/assets/og/albina-og.jpg", type: "jpeg", quality: 86 });
await b.close();
