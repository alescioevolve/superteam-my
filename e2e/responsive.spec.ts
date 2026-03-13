import { test, expect } from "@playwright/test";

test.describe("Responsive Design", () => {
  test("mobile: should show hamburger menu", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    // Hamburger button should be visible on mobile
    const menuButton = page.getByRole("button", { name: /menu/i });
    await expect(menuButton).toBeVisible();
  });

  test("mobile: should open mobile menu on hamburger click", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    const menuButton = page.getByRole("button", { name: /menu/i });
    await menuButton.click();
    // Should show navigation links in mobile menu (wait for animation)
    const banner = page.getByRole("banner");
    await expect(
      banner.getByRole("link", { name: "Home" })
    ).toBeVisible({ timeout: 10000 });
    await expect(
      banner.getByRole("link", { name: "Members" })
    ).toBeVisible();
  });

  test("desktop: should show full navbar links", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    const nav = page.locator("nav");
    await expect(nav.getByText("Home")).toBeVisible();
    await expect(nav.getByText("Members")).toBeVisible();
  });

  test("mobile: hero should be visible and readable", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: /Building Solana.*Future.*Malaysia/i })
    ).toBeVisible();
  });

  test("tablet: members grid should adapt", async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto("/members");
    await expect(
      page.getByRole("heading", { name: /Our Members/i })
    ).toBeVisible();
    // Grid should be visible and adapted
    const memberCards = page.locator(".glass.rounded-2xl");
    await expect(memberCards.first()).toBeVisible();
  });
});
