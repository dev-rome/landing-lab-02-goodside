import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { VIEWPORT_HEIGHT } from "./breakpoints";
import { WCAG_TAGS } from "./wcag";

// WebKit follows macOS: Tab skips links unless Option is held.
const tabKey = (browserName: string) => (browserName === "webkit" ? "Alt+Tab" : "Tab");

const menuButton = (page: Page) => page.getByRole("button", { name: "Menu" });
const nav = (page: Page) => page.getByRole("navigation", { name: "Main" });

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test.describe("on desktop", () => {
  test.use({ viewport: { width: 1440, height: VIEWPORT_HEIGHT } });

  test("tabs through the header in reading order", async ({ page, browserName }) => {
    const expected = [
      "Skip to content",
      "goodside",
      "Treatments",
      "First visit",
      "Prices",
      "Book a visit",
    ];
    for (const name of expected) {
      await page.keyboard.press(tabKey(browserName));
      await expect(page.locator(":focus")).toHaveAccessibleName(name);
      await expect(page.locator(":focus")).toBeInViewport({ ratio: 1 });
    }
  });

  test("shows the links inline without a menu button", async ({ page }) => {
    await expect(nav(page).getByRole("link")).toHaveCount(3);
    await expect(menuButton(page)).toBeHidden();
  });

  test("links use the ink colour, not the browser's popover default", async ({ page }) => {
    await expect(nav(page)).toHaveCSS("color", "rgb(27, 23, 48)");
  });
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 360, height: VIEWPORT_HEIGHT } });

  test("keeps booking visible and the links behind the menu", async ({ page }) => {
    await expect(page.getByRole("link", { name: "Book a visit" })).toBeVisible();
    await expect(nav(page)).toBeHidden();
  });

  test("opens with the keyboard, then Escape closes it and returns focus", async ({
    page,
    browserName,
  }) => {
    await menuButton(page).focus();
    await page.keyboard.press("Enter");
    await expect(nav(page)).toBeVisible();

    await page.keyboard.press(tabKey(browserName));
    await expect(page.locator(":focus")).toHaveAccessibleName("Treatments");

    await page.keyboard.press("Escape");
    await expect(nav(page)).toBeHidden();
    await expect(menuButton(page)).toBeFocused();
  });

  test("closes after following a link", async ({ page }) => {
    await menuButton(page).click();
    await nav(page).getByRole("link", { name: "Prices" }).click();
    await expect(page).toHaveURL(/#prices$/);
    await expect(nav(page)).toBeHidden();
  });

  test("closes when tapping the button again or outside", async ({ page }) => {
    await menuButton(page).click();
    await expect(nav(page)).toBeVisible();
    await menuButton(page).click();
    await expect(nav(page)).toBeHidden();

    await menuButton(page).click();
    await expect(nav(page)).toBeVisible();
    await page.mouse.click(180, VIEWPORT_HEIGHT - 20);
    await expect(nav(page)).toBeHidden();
  });

  test("closes when the screen widens to the desktop layout", async ({ page }) => {
    await menuButton(page).click();
    await page.setViewportSize({ width: 1024, height: VIEWPORT_HEIGHT });
    await expect(page.locator(":popover-open")).toHaveCount(0);
    await expect(nav(page)).toBeVisible();
  });

  test("open menu has no WCAG A/AA violations", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await menuButton(page).click();
    await expect(nav(page)).toBeVisible();
    const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
    expect(results.violations).toEqual([]);
  });

  test("fits a 320px screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: VIEWPORT_HEIGHT });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
