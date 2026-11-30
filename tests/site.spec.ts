import { expect, test, type Page } from "@playwright/test";
import { products } from "../src/data/products";

// Skip the one-off branded intro in every test unless a test opts in.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    try {
      if (!sessionStorage.getItem("albina-test-intro")) sessionStorage.setItem("albina-intro", "1");
    } catch {}
  });
});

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

test("homepage group links open the matching catalogue filter", async ({ page }) => {
  await page.goto("/bs");
  await page.locator("#ponuda").getByRole("link", { name: /Pakovanja 1 L/ }).click();
  await expect(page).toHaveURL(/\/bs\/proizvodi\?family=carton/);
  await expect(gridLinks(page)).toHaveCount(6);
});

test("hero CTA goes straight to the catalogue", async ({ page }) => {
  await page.goto("/bs");
  await page.locator("#hero-title").locator("..").getByRole("link", { name: "Istraži proizvode" }).click();
  await expect(page).toHaveURL(/\/bs\/proizvodi$/);
});

test("back from a product keeps the filter and scroll position", async ({ page }) => {
  await page.goto("/bs/proizvodi?family=can");
  await page.mouse.wheel(0, 700);
  await page.waitForTimeout(900);
  const before = await page.evaluate(() => Math.round(scrollY));
  expect(before).toBeGreaterThan(300);
  await gridLinks(page).nth(5).click();
  await expect(page).toHaveURL(/\/bs\/proizvodi\/[a-z0-9-]+$/);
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

test("leaving and re-entering the homepage leaves no stale pins or scroll lock", async ({ page }) => {
  await page.goto("/bs");
  await expect(page.locator(".pin-spacer")).toHaveCount(1);
  await page.locator("header").getByRole("link", { name: "Proizvodi" }).click();
  await expect(page).toHaveURL(/\/bs\/proizvodi$/);
  await expect(page.locator(".pin-spacer")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("");
  await page.goBack();
  await expect(page).toHaveURL(/\/bs$/);
  await expect(page.locator(".pin-spacer")).toHaveCount(1);
  await page.locator("header").getByRole("link", { name: "Kontakt" }).click();
  await expect(page.locator(".pin-spacer")).toHaveCount(0);
  // page is scrollable to its end
  const h = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect.poll(() => page.evaluate(() => Math.round(scrollY))).toBeGreaterThan(h - 5);
});

test("switching language inside the pinned sequence rebuilds it cleanly", async ({ page }) => {
  await page.goto("/bs");
  await page.locator("#flavours").scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  await page.mouse.wheel(0, 900);
  await page.waitForTimeout(800);
  await page.mouse.wheel(0, -120); // a small upward scroll brings the header back
  await page.waitForTimeout(700);
  await page.locator("header").getByRole("button", { name: "Switch to English" }).click();
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator(".pin-spacer")).toHaveCount(1);
  await expect(page.getByRole("navigation", { name: "Choose a flavour" })).toBeAttached();
  expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("");
});

test("flavour index: every flavour can be selected and stays in sync", async ({ page }) => {
  await page.goto("/bs");
  await page.locator("#flavours").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1000); // let smooth scrolling settle before using the index
  const rail = page.getByRole("navigation", { name: "Odaberi okus" });
  await expect(rail).toBeVisible();
  const names = ["Narandža", "Breskva", "Ananas", "Crveno grožđe", "Kruška", "Mango"];
  for (const i of [3, 0, 5, 1, 4, 2]) {
    await rail.getByRole("button", { name: names[i] }).click();
    await expect(rail.getByRole("button", { name: names[i] })).toHaveAttribute("aria-current", "step", { timeout: 6000 });
    await page.waitForTimeout(900);
    // the matching scene is the visible one: its can and name are fully opaque
    const visible = await page.evaluate((idx) => {
      const scene = document.querySelectorAll<HTMLElement>(".fx-scene")[idx];
      const can = scene.querySelector<HTMLElement>(".fx-can")!;
      const word = scene.querySelector<HTMLElement>(".fx-word")!;
      return [getComputedStyle(can).opacity, getComputedStyle(word).opacity];
    }, i);
    expect(visible).toEqual(["1", "1"]);
  }
  await page.getByRole("button", { name: "Preskoči na ponudu ↓" }).click();
  await expect(page.locator("#groups-title")).toBeInViewport({ timeout: 5000 });
});

test("reduced motion shows every flavour as a static panel", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto("/en");
  await expect(page.locator(".fx")).not.toHaveClass(/is-enhanced/);
  await expect(page.locator(".pin-spacer")).toHaveCount(0);
  const heights = await page.locator(".fx-scene").evaluateAll((els) => els.map((e) => e.getBoundingClientRect().height));
  expect(heights).toHaveLength(6);
  heights.forEach((h) => expect(h).toBeGreaterThanOrEqual(790));
  await expect(page.locator("#hero-title")).toBeVisible();
  await ctx.close();
});

test("content is visible without JavaScript", async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto("/bs");
  await expect(page.locator("#hero-title")).toBeVisible();
  await expect(page.locator("#groups-title")).toBeAttached();
  await expect(page.locator(".intro")).toBeHidden();
  await ctx.close();
});

test("the intro never blocks the page", async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem("albina-test-intro", "1");
    sessionStorage.removeItem("albina-intro");
  });
  await page.goto("/bs");
  await expect(page.locator(".intro")).toBeHidden({ timeout: 2500 });
  await expect(page.locator("html")).not.toHaveClass(/show-intro/);
});

test("mobile flavour slider swipes and syncs its controls @mobile", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/bs");
  await expect(page.locator(".pin-spacer")).toHaveCount(0);
  const track = page.locator("#flavours ul[aria-roledescription=carousel]");
  await track.scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Sljedeći okus" }).click();
  await expect(page.getByRole("button", { name: "Breskva" })).toHaveAttribute("aria-current", "step");
  await page.getByRole("button", { name: "Kruška" }).click();
  await expect(page.getByRole("button", { name: "Kruška" })).toHaveAttribute("aria-current", "step");
  // native horizontal swipe
  await track.evaluate((el) => el.scrollBy({ left: -el.clientWidth, behavior: "instant" }));
  await expect(page.getByRole("button", { name: "Crveno grožđe" })).toHaveAttribute("aria-current", "step");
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
