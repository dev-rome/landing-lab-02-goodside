import { expect, test, type Page } from "@playwright/test";
import { VIEWPORT_HEIGHT } from "./breakpoints";

const hero = (page: Page) => page.getByRole("region", { name: "Great teeth, without the dread." });

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("button leads to the treatments section", async ({ page }) => {
  await hero(page).getByRole("link", { name: "What would you change?" }).click();
  await expect(page).toHaveURL(/#treatments$/);
});

test("headline, text and button fit on a phone screen without scrolling", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await expect(page.getByRole("heading", { level: 1 })).toBeInViewport({ ratio: 1 });
  await expect(hero(page).getByText("Tell us what bothers you.")).toBeInViewport({ ratio: 1 });
  await expect(hero(page).getByRole("link")).toBeInViewport({ ratio: 1 });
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
