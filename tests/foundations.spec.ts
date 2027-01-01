import { expect, test } from "@playwright/test";

const INK = "rgb(27, 23, 48)";
const CANVAS = "rgb(236, 235, 243)";

test.describe("design foundations", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("loads the Figtree web font", async ({ page }) => {
    const loaded = await page.evaluate(async () => {
      await document.fonts.ready;
      return [...document.fonts].filter((font) => font.status === "loaded").map((f) => f.family);
    });
    expect(loaded.some((family) => family.startsWith("Figtree"))).toBe(true);
  });

  test("applies the token colours and font", async ({ page }) => {
    const body = page.locator("body");
    await expect(body).toHaveCSS("color", INK);
    await expect(body).toHaveCSS("background-color", CANVAS);
    await expect(body).toHaveCSS("font-family", /^Figtree/);
  });
});
