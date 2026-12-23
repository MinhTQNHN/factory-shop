import { expect, test } from "@playwright/test";

test("prices a cart with a coupon", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Quantity of T-shirt").fill("4");
  const summary = page.getByLabel("Summary");
  await expect(summary).toContainText("$100.00");
  await page.getByLabel("Coupon").fill("WELCOME10");
  await expect(summary).toContainText("-$10.00");
  await expect(summary).toContainText("$90.00");
});

test("says why a coupon is refused", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Coupon").fill("NOPE");
  await expect(page.getByRole("alert")).toHaveText("This coupon is not valid.");
});
