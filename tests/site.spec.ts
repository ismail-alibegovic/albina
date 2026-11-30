import { expect, test } from "@playwright/test";
import { products } from "../src/data/products";

// Skip the one-off branded intro in every test.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    try {
      sessionStorage.setItem("albina-intro", "1");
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

test.describe("routes", () => {
  for (const path of ROUTES) {
    test(`${path} renders with one h1`, async ({ page }) => {
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("html")).toHaveAttribute("lang", path.startsWith("/bs") ? "bs" : "en");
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
});

test("every product page shows its official barcode", async ({ page, request }) => {
  expect(products).toHaveLength(17);
  for (const p of products) {
    const res = await request.get(`/en/products/${p.slug}`);
    expect(res.status(), p.slug).toBe(200);
    expect(await res.text(), p.slug).toContain(p.official.barcode);
  }
  await page.goto("/en/products/peach-1l");
  await expect(page.getByText("3877002082092")).toBeVisible();
});

test("language switch keeps the current product", async ({ page }) => {
  await page.goto("/bs/proizvodi/mango-330ml");
  await page.getByRole("button", { name: "Switch to English" }).first().click();
  await expect(page).toHaveURL(/\/en\/products\/mango-330ml$/);
  await expect(page.getByRole("heading", { name: "Product details" })).toBeVisible();
});

test("product explorer filters by packaging family", async ({ page }) => {
  await page.goto("/en/products");
  const grid = page.locator("#explorer ul > li a[href*='/products/']");
  await expect(grid).toHaveCount(17);
  const expectations: [string, number][] = [
    ["330 ml", 7],
    ["1 L", 6],
    ["Junior", 4],
    ["Bitter Soda", 1],
    ["All", 17],
  ];
  for (const [label, count] of expectations) {
    await page.getByRole("button", { name: label, exact: true }).click();
    await expect(grid).toHaveCount(count);
  }
});

test("explorer filter can be deep-linked", async ({ page }) => {
  await page.goto("/en/products?family=junior");
  await expect(page.locator("#explorer ul > li a[href*='/products/']")).toHaveCount(4);
});

test("flavour indicator jumps to a flavour", async ({ page }) => {
  await page.goto("/en");
  await page.locator("#flavours").scrollIntoViewIfNeeded();
  const rail = page.getByRole("navigation", { name: "Choose a flavour" });
  await expect(rail).toBeVisible();
  await rail.getByRole("button").nth(3).click();
  await expect(rail.getByRole("button").nth(3)).toHaveAttribute("aria-current", "step", { timeout: 6000 });
});

test("reduced motion shows every flavour as a static panel", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto("/en");
  await expect(page.locator(".fx")).not.toHaveClass(/is-enhanced/);
  const heights = await page.locator(".fx-scene").evaluateAll((els) => els.map((e) => e.getBoundingClientRect().height));
  expect(heights).toHaveLength(6);
  heights.forEach((h) => expect(h).toBeGreaterThanOrEqual(790));
  await ctx.close();
});

test("mobile menu opens, traps attention and closes @mobile", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/en");
  await page.getByRole("button", { name: "Menu" }).click();
  const dialog = page.getByRole("dialog", { name: "Menu" });
  await expect(dialog.getByRole("link", { name: "Business partners" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

for (const width of [375, 390, 768, 1024, 1440, 1920]) {
  test(`no horizontal overflow at ${width}px`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await ctx.newPage();
    for (const path of ["/bs", "/en/products/sour-cherry-apple-1l", "/bs/kontakt"]) {
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, `${path} @ ${width}`).toBeLessThanOrEqual(0);
    }
    await ctx.close();
  });
}
