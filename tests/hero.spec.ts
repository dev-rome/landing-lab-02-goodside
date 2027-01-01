import { expect, test, type Locator, type Page } from "@playwright/test";
import { VIEWPORT_HEIGHT } from "./breakpoints";

const hero = (page: Page): Locator =>
  page.getByRole("region", { name: "Great teeth, without the dread." });
const treatmentsButton = (page: Page): Locator =>
  hero(page).getByRole("link", { name: "What would you change?" });

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("button leads to the treatments section", async ({ page }) => {
  await treatmentsButton(page).click();
  await expect(page).toHaveURL(/#treatments$/);
});

test("headline, text and button fit on a phone screen without scrolling", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await expect(page.getByRole("heading", { level: 1 })).toBeInViewport({ ratio: 1 });
  await expect(hero(page).getByText("Tell us what bothers you.")).toBeInViewport({ ratio: 1 });
  await expect(treatmentsButton(page)).toBeInViewport({ ratio: 1 });
});

for (const width of [1024, 1440]) {
  test(`headline takes two lines at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: VIEWPORT_HEIGHT });
    await page.evaluate(() => document.fonts.ready);
    const lines = await page.getByRole("heading", { level: 1 }).evaluate((el: HTMLElement) => {
      return Math.round(el.offsetHeight / parseFloat(getComputedStyle(el).lineHeight));
    });
    expect(lines).toBe(2);
  });
}

test.describe("photo", () => {
  const photo = (page: Page) => hero(page).getByRole("img", { name: /smiling widely/ });
  const box = async (locator: Locator) => (await locator.boundingBox())!;

  test("loads straight away", async ({ page }) => {
    await expect(photo(page)).toHaveAttribute("loading", "eager");
    await expect(photo(page)).toHaveAttribute("fetchpriority", "high");
    await expect
      .poll(() => photo(page).evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
  });

  test("sits beside the headline tile on desktop, at the same height", async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: VIEWPORT_HEIGHT });
    const intro = await box(page.locator(".intro"));
    const image = await box(photo(page));
    expect(image.x).toBeGreaterThan(intro.x + intro.width);
    expect(image.y).toBeCloseTo(intro.y, 0);
    expect(image.height).toBeCloseTo(intro.height, 0);
  });

  test("sits below the headline tile on a phone, at the same width", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: VIEWPORT_HEIGHT });
    const intro = await box(page.locator(".intro"));
    const image = await box(photo(page));
    expect(image.y).toBeGreaterThan(intro.y + intro.height);
    expect(image.width).toBeCloseTo(intro.width, 0);
  });
});

test("first visit tile shows the price and what it covers", async ({ page }) => {
  const tile = page.locator(".price");
  await expect(tile).toContainText("$90");
  await expect(tile).toContainText(
    "First visit, 45 minutes. It comes off any treatment you choose.",
  );
});

const downloadedChair = (page: Page) =>
  page.evaluate(() =>
    performance.getEntriesByType("resource").some(({ name }) => name.includes("/chair.")),
  );

test.describe("chair photo on a phone", () => {
  test.use({ viewport: { width: 360, height: VIEWPORT_HEIGHT } });

  test("is hidden and never downloaded", async ({ page }) => {
    await page.waitForLoadState("networkidle");
    await expect(page.locator(".chair")).toBeHidden();
    expect(await downloadedChair(page)).toBe(false);
  });
});

test.describe("chair photo on desktop", () => {
  test.use({ viewport: { width: 1440, height: VIEWPORT_HEIGHT } });

  test("is shown", async ({ page }) => {
    await expect(page.locator(".chair")).toBeVisible();
    await expect.poll(() => downloadedChair(page)).toBe(true);
  });
});

test("the three lower tiles line up in one row on desktop", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: VIEWPORT_HEIGHT });
  const boxes = await Promise.all(
    [".chair", ".times", ".price"].map((tile) => page.locator(tile).boundingBox()),
  );
  for (const tile of boxes) {
    expect(tile!.y).toBeCloseTo(boxes[0]!.y, 0);
    expect(tile!.height).toBeCloseTo(boxes[0]!.height, 0);
  }
});
