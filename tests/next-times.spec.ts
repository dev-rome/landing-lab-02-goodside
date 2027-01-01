import { expect, test, type Page } from "@playwright/test";

const heading = (page: Page) => page.locator("#next-day");

const DATES = [
  { today: "Monday", now: new Date(2027, 0, 11, 10), next: "Tuesday 12 January" },
  { today: "Friday", now: new Date(2027, 0, 8, 10), next: "Monday 11 January" },
  { today: "Saturday", now: new Date(2027, 0, 9, 10), next: "Monday 11 January" },
  {
    today: "the last day of a month",
    now: new Date(2027, 2, 31, 23, 59),
    next: "Thursday 1 April",
  },
];

for (const { today, now, next } of DATES) {
  test(`on ${today}, shows the next weekday`, async ({ page }) => {
    await page.clock.setFixedTime(now);
    await page.goto("/");
    await expect(heading(page)).toHaveText(next);
  });
}

test("lists four times that lead to booking", async ({ page }) => {
  await page.goto("/");
  const day = await heading(page).innerText();
  const times = page.getByRole("list", { name: day }).getByRole("link");
  await expect(times).toHaveText(["9:00", "10:30", "2:00", "4:30"]);

  await times.nth(1).click();
  await expect(page).toHaveURL(/\/#book$/);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("still shows a weekday", async ({ page }) => {
    await page.goto("/");
    await expect(heading(page)).toHaveText(/^(Mon|Tues|Wednes|Thurs|Fri)day \d{1,2} [A-Z][a-z]+$/);
  });
});
