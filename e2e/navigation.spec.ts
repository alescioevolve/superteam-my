import { test, expect } from "@playwright/test";

test.describe("Navigation", () => {
  test("should navigate from home to members page", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /View All Members/i }).click();
    await expect(page).toHaveURL("/members");
    await expect(
      page.getByRole("heading", { name: /Our Members/i })
    ).toBeVisible();
  });

  test("should navigate to admin dashboard", async ({ page }) => {
    await page.goto("/admin");
    await expect(
      page.getByRole("heading", { name: /Admin Dashboard/i })
    ).toBeVisible();
  });

  test("should navigate between admin sections", async ({ page }) => {
    await page.goto("/admin");
    await page.locator('a[href="/admin/members"]').first().click();
    await page.waitForURL("/admin/members");
    await expect(page).toHaveURL("/admin/members");

    await page.goto("/admin");
    await page.locator('a[href="/admin/events"]').first().click();
    await page.waitForURL("/admin/events");
    await expect(page).toHaveURL("/admin/events");

    await page.goto("/admin");
    await page.locator('a[href="/admin/partners"]').first().click();
    await page.waitForURL("/admin/partners");
    await expect(page).toHaveURL("/admin/partners");
  });

  test("should display 404 page for unknown routes", async ({ page }) => {
    await page.goto("/this-page-does-not-exist");
    await expect(page.getByText(/404/)).toBeVisible();
    await expect(page.getByText(/Page Not Found/i)).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Back to Home/i })
    ).toBeVisible();
  });

  test("404 back to home link should work", async ({ page }) => {
    await page.goto("/nonexistent-page");
    await page.getByRole("link", { name: /Back to Home/i }).click();
    await page.waitForURL("/", { timeout: 15000 });
    await expect(page).toHaveURL("/");
  });
});
