import { expect, test, type Page } from "@playwright/test";
import { products } from "../src/data/products";

const ROUTES = [
  "/bs",
  "/en",
  "/bs/proizvodi",
  "/en/products",
  "/bs/proizvodi/orange-330ml",
  "/en/products/sour-cherry-apple-1l",
  "/bs/o-nama",
  "/en/about",
  "/bs/partneri",
  "/en/partners",
  "/bs/kontakt",
  "/en/contact",
];

const gridLinks = (page: Page) => page.locator("main ul > li > a[href*='/products/'], main ul > li > a[href*='/proizvodi/']");

test.describe("routes and SEO", () => {
  for (const path of ROUTES) {
    test(`${path} renders with one h1, canonical and hreflang`, async ({ page }) => {
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("html")).toHaveAttribute("lang", path.startsWith("/bs") ? "bs" : "en");
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      expect(canonical).toMatch(new RegExp(`${path.replace(/\//g, "\\/")}$`));
      await expect(page.locator('link[rel="alternate"][hreflang="bs"]')).toHaveCount(1);
      await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveCount(1);
      await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveCount(1);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
      // canonical, hreflang and OG/Twitter images share one absolute origin (SITE_URL)
      const origin = new URL(canonical!).origin;
      const og = await page.locator('meta[property="og:image"]').first().getAttribute("content");
      const tw = await page.locator('meta[name="twitter:image"]').first().getAttribute("content");
      expect(new URL(og!).origin).toBe(origin);
      expect(new URL(tw!).origin).toBe(origin);
      if (process.env.EXPECT_SITE_URL) expect(origin).toBe(process.env.EXPECT_SITE_URL);
    });
  }

  test("root redirects to a locale (browser language, else Bosnian)", async ({ browser }) => {
    const ctx = await browser.newContext({ locale: "bs-BA" });
    const page = await ctx.newPage();
    await page.goto("/");
    await expect(page).toHaveURL(/\/bs$/);
    await ctx.close();
  });

  test("unknown product is a 404", async ({ page }) => {
    const res = await page.goto("/en/products/does-not-exist");
    expect(res?.status()).toBe(404);
  });

  test("robots.txt and sitemap.xml are served", async ({ request }) => {
    const robots = await request.get("/robots.txt");
    expect(robots.status()).toBe(200);
    expect(await robots.text()).toContain("Sitemap:");
    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.status()).toBe(200);
    const xml = await sitemap.text();
    // 5 pages + 17 products, in two languages, with alternates
    expect((xml.match(/<url>/g) ?? []).length).toBe((5 + products.length) * 2);
    expect(xml).toContain("/bs/proizvodi/apple-100-1l");
    expect(xml).toContain('hreflang="en"');
  });
});

test("every product page shows its official barcode", async ({ request }) => {
  expect(products).toHaveLength(17);
  for (const p of products) {
    const res = await request.get(`/bs/proizvodi/${p.slug}`);
    expect(res.status(), p.slug).toBe(200);
    expect(await res.text(), p.slug).toContain(p.official.barcode);
  }
});

test("Bosnian product titles use Bosnian names and classification is consistent", async ({ page }) => {
  await page.goto("/bs/proizvodi/orange-330ml");
  await expect(page.locator("h1")).toContainText("Narandža");
  await expect(page.getByText("Voćni nektar", { exact: true })).toBeVisible();
  await expect(page.getByText("Voćni sok", { exact: true })).toHaveCount(0);
  await page.goto("/bs/proizvodi/red-grape-1l");
  await expect(page.locator("h1")).toContainText("Crveno grožđe");
});

test("no doubled volume labels in the catalogue", async ({ page }) => {
  await page.goto("/bs/proizvodi");
  const text = await page.locator("main").innerText();
  expect(text).not.toMatch(/330 ml\s*330 ml/i);
  expect(text).not.toMatch(/1 L\s*1 L/);
});

test("language switch keeps the current product", async ({ page }) => {
  await page.goto("/bs/proizvodi/mango-330ml");
  await page.getByRole("button", { name: "Switch to English" }).first().click();
  await expect(page).toHaveURL(/\/en\/products\/mango-330ml$/);
  await expect(page.getByRole("heading", { name: "Product details" })).toBeVisible();
});

test("catalogue filters update the URL and can be deep-linked", async ({ page }) => {
  await page.goto("/bs/proizvodi");
  await expect(gridLinks(page)).toHaveCount(17);
  const expectations: [string, number, string | null][] = [
    ["Limenke 330 ml", 7, "can"],
    ["Pakovanja 1 L", 6, "carton"],
    ["Junior", 4, "junior"],
    ["Bitter Soda", 1, "soda"],
    ["Sve", 17, null],
  ];
  for (const [label, count, family] of expectations) {
    await page.getByRole("button", { name: label, exact: true }).click();
    await expect(gridLinks(page)).toHaveCount(count);
    if (family) await expect(page).toHaveURL(new RegExp(`family=${family}`));
    else await expect(page).not.toHaveURL(/family=/);
  }
  await page.goto("/bs/proizvodi?family=junior");
  await expect(gridLinks(page)).toHaveCount(4);
});

test("hero shows a 1 L carton, a 330 ml can and a Junior pack in the first viewport", async ({ browser }) => {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 768, height: 1024 }, { width: 390, height: 844 }]) {
    const ctx = await browser.newContext({ viewport });
    const page = await ctx.newPage();
    await page.goto("/en");
    const packs = page.locator(".hx-pack");
    await expect(packs).toHaveCount(3);
    await page.waitForTimeout(1600);
    const boxes = await packs.evaluateAll((els) =>
      els.map((e) => {
        const r = e.getBoundingClientRect();
        return { top: r.top, bottom: r.bottom, left: r.left, right: r.right, w: r.width, opacity: getComputedStyle(e).opacity, src: e.querySelector("img")!.getAttribute("src") ?? "" };
      }),
    );
    expect(boxes.map((b) => b.src).join(" ")).toMatch(/cartons.*cans.*junior|cartons%2F.*cans%2F.*junior%2F/);
    for (const b of boxes) {
      expect(b.opacity, JSON.stringify(viewport)).toBe("1");
      expect(b.top, JSON.stringify(viewport)).toBeGreaterThanOrEqual(0);
      expect(b.bottom, JSON.stringify(viewport)).toBeLessThanOrEqual(viewport.height + 2);
      expect(b.left).toBeGreaterThanOrEqual(0);
      expect(b.right).toBeLessThanOrEqual(viewport.width);
      expect(b.w, "pack is large enough to read").toBeGreaterThan(55);
    }
    await ctx.close();
  }
});

test("range navigation jumps to each family chapter", async ({ page }) => {
  await page.goto("/en");
  const nav = page.getByRole("navigation", { name: "The Albina range" });
  for (const [label, id] of [["1 L cartons", "cartons"], ["330 ml cans", "cans"], ["Junior 200 ml", "junior"], ["Bitter Soda", "bitter-soda"]] as const) {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(600);
    await nav.getByRole("link", { name: new RegExp(label) }).click();
        await expect.poll(() => page.evaluate((s) => Math.abs(document.getElementById(s)!.getBoundingClientRect().top), id), { timeout: 4000 }).toBeLessThan(40);
  }
});

test("chapter links open the matching catalogue filter or product", async ({ page }) => {
  await page.goto("/bs");
  await page.locator("#cartons").getByRole("link", { name: "Sva pakovanja od 1 L" }).click();
  await expect(page).toHaveURL(/\/bs\/proizvodi\?family=carton/);
  await expect(gridLinks(page)).toHaveCount(6);
  await page.goto("/bs");
  await page.locator("#junior").getByRole("link", { name: "Pogledaj Junior ponudu" }).click();
  await expect(page).toHaveURL(/family=junior/);
  await expect(gridLinks(page)).toHaveCount(4);
  await page.goto("/bs");
  await page.locator("#cans").getByRole("link", { name: "Sve limenke" }).click();
  await expect(page).toHaveURL(/family=can/);
  await page.goto("/bs");
  await page.locator("#bitter-soda").getByRole("link", { name: "Detalji proizvoda" }).click();
  await expect(page).toHaveURL(/\/bs\/proizvodi\/bitter-soda-330ml$/);
});

test("can flavour controls keep name, details, colour and link in sync", async ({ page }) => {
  await page.goto("/en");
  const section = page.locator("#cans");
  await section.scrollIntoViewIfNeeded();
  const flavourList = [
    ["Peach", "peach-330ml", "Peach nectar"],
    ["Red Grape", "red-grape-330ml", "Red grape still drink"],
    ["Mango", "mango-330ml", "Mango nectar"],
    ["Orange", "orange-330ml", "Orange nectar"],
  ];
  for (const [name, slug, desc] of flavourList) {
    await section.getByRole("button", { name, exact: true }).click();
    await expect(section.getByRole("button", { name, exact: true })).toHaveAttribute("aria-pressed", "true");
    await page.waitForTimeout(800);
    // exactly one flavour text is visible, and it is the selected one
    const visible = await section.locator(".cc-text").evaluateAll((els) => els.filter((e) => getComputedStyle(e).visibility !== "hidden" && getComputedStyle(e).opacity === "1").map((e) => e.textContent));
    expect(visible).toHaveLength(1);
    expect(visible[0]).toContain(name);
    expect(visible[0]).toContain(desc);
    await expect(section.getByRole("link", { name: /Product details/ })).toHaveAttribute("href", new RegExp(`/en/products/${slug}$`));
    const layers = await section.locator(".cc-layer").evaluateAll((els) => els.filter((e) => getComputedStyle(e).visibility !== "hidden").length);
    expect(layers).toBe(1);
  }
});

test("English homepage has no Bosnian descriptor copy outside packaging art", async ({ page }) => {
  await page.goto("/en");
  const text = await page.locator("main").innerText();
  expect(text).not.toMatch(/Nektar od|Voćni napitak|Gazirano piće/);
  await page.goto("/bs");
  expect(await page.locator("main").innerText()).toContain("Nektar od narandže");
});

test("no pinned sections, stale triggers or scroll lock across navigation", async ({ page }) => {
  await page.goto("/bs");
  await expect(page.locator(".pin-spacer")).toHaveCount(0);
  await page.locator("header").getByRole("link", { name: "Proizvodi" }).click();
  await expect(page).toHaveURL(/\/bs\/proizvodi$/);
  expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("");
  await page.goBack();
  await expect(page).toHaveURL(/\/bs$/);
  await expect(page.locator(".hx-pack").first()).toBeVisible();
  await page.getByRole("button", { name: "Switch to English" }).first().click();
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator("#cans")).toBeAttached();
  await page.locator("header").getByRole("link", { name: "Contact" }).click();
  await expect(page).toHaveURL(/\/en\/contact$/);
  await page.waitForTimeout(500);
  const h = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect.poll(() => page.evaluate(() => Math.round(scrollY))).toBeGreaterThan(h - 5);
});

test("reduced motion shows the complete static composition", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto("/en");
  for (const sel of [".hx-pack", ".ct-pack", ".jr-pack", ".cc-thumb"]) {
    const ops = await page.locator(sel).evaluateAll((els) => els.map((e) => getComputedStyle(e).opacity));
    expect(ops.length, sel).toBeGreaterThan(0);
    ops.forEach((o) => expect(o, sel).toBe("1"));
  }
  await expect(page.locator("#hero-title")).toBeVisible();
  // the Junior fan is already open
  const rot = await page.locator(".jr-pack").first().evaluate((e) => getComputedStyle(e).transform);
  expect(rot).not.toBe("none");
  await ctx.close();
});

test("content is visible without JavaScript", async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto("/bs");
  await expect(page.locator("#hero-title")).toBeVisible();
  for (const sel of [".hx-pack", ".ct-pack", ".jr-pack"]) {
    const ops = await page.locator(sel).evaluateAll((els) => els.map((e) => getComputedStyle(e).opacity));
    ops.forEach((o) => expect(o, sel).toBe("1"));
  }
  await expect(page.locator("#cans h2")).toBeAttached();
  await ctx.close();
});

test("hero CTA goes straight to the catalogue", async ({ page }) => {
  await page.goto("/bs");
  await page.locator("#hero-title").locator("..").getByRole("link", { name: "Istraži cijelu ponudu" }).click();
  await expect(page).toHaveURL(/\/bs\/proizvodi$/);
});

test("back from a product keeps the filter and scroll position", async ({ page }) => {
  await page.goto("/bs/proizvodi?family=can");
  await page.waitForLoadState("networkidle");
  await page.mouse.wheel(0, 700);
  await expect.poll(() => page.evaluate(() => Math.round(scrollY))).toBeGreaterThan(300);
  await page.waitForTimeout(600);
  const before = await page.evaluate(() => Math.round(scrollY));
  // click a card that is already fully on screen, so the click itself does not scroll
  await page.evaluate(() => {
    const links = [...document.querySelectorAll<HTMLAnchorElement>("main ul > li > a[href*='/proizvodi/']")];
    links.find((a) => { const r = a.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; })!.click();
  });
  await expect(page).toHaveURL(/\/bs\/proizvodi\/[a-z0-9-]+$/);
  await page.waitForLoadState("networkidle"); // a click before hydration is a full page load
  await page.getByRole("link", { name: /Svi proizvodi/ }).click();
  await expect(page).toHaveURL(/family=can/);
  await expect(gridLinks(page)).toHaveCount(7);
  await expect.poll(() => page.evaluate(() => Math.round(scrollY)), { timeout: 4000 }).toBeGreaterThan(before - 120);
  // browser Back/Forward work too
  await page.goForward();
  await expect(page).toHaveURL(/\/bs\/proizvodi\/[a-z0-9-]+$/);
  await page.goBack();
  await expect(page).toHaveURL(/family=can/);
});

test("mobile menu opens and closes @mobile", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/en");
  await page.getByRole("button", { name: "Menu" }).click();
  const dialog = page.getByRole("dialog", { name: "Menu" });
  await expect(dialog.getByRole("link", { name: "Partnerships" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("");
});

for (const width of [375, 390, 768, 1024, 1440, 1920]) {
  test(`no horizontal overflow at ${width}px`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await ctx.newPage();
    for (const path of ["/bs", "/bs/proizvodi", "/bs/proizvodi/sour-cherry-apple-1l", "/bs/kontakt", "/en/partners"]) {
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, `${path} @ ${width}`).toBeLessThanOrEqual(0);
    }
    await ctx.close();
  });
}

test.describe("custom cursor loads only for mouse users", () => {
  const motionChunk = async (page: Page, path: string, act?: () => Promise<void>) => {
    const urls = new Set<string>();
    page.on("request", (req) => {
      if (req.resourceType() === "script" && req.url().includes("/_next/static/chunks/")) urls.add(req.url());
    });
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    if (act) await act();
    await page.waitForTimeout(800);
    // the motion library is recognisable by a string it always contains
    const hits: string[] = [];
    for (const u of urls) {
      const body = await (await page.request.get(u)).text();
      if (body.includes("framerAppearId")) hits.push(u);
    }
    return hits;
  };
  const dot = 'div[aria-hidden="true"].pointer-events-none.fixed.z-\\[100\\]';

  test("desktop with a mouse: motion chunk loads and the dot follows and grows", async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    const loaded = await motionChunk(page, "/en", () => page.mouse.move(700, 450));
    expect(loaded.length).toBe(1);
    await expect(page.locator(dot)).toHaveCount(1);
    await page.locator("#cans").scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    const box = (await page.locator("#cans").getByRole("button", { name: "Pear", exact: true }).boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 6 });
    await expect.poll(() => page.locator(dot).evaluate((d) => Math.round(d.getBoundingClientRect().width))).toBe(48);
    await ctx.close();
  });

  test("touch device: no motion chunk, no dot", async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, hasTouch: true, isMobile: true });
    const page = await ctx.newPage();
    expect(await motionChunk(page, "/en")).toHaveLength(0);
    await expect(page.locator(dot)).toHaveCount(0);
    await ctx.close();
  });

  test("reduced motion: no motion chunk, no dot", async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    expect(await motionChunk(page, "/en", () => page.mouse.move(600, 400))).toHaveLength(0);
    await expect(page.locator(dot)).toHaveCount(0);
    await ctx.close();
  });

  test("other pages: no motion chunk", async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    expect(await motionChunk(page, "/en/products", () => page.mouse.move(600, 400))).toHaveLength(0);
    await ctx.close();
  });
});
