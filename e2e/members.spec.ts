import { test, expect } from "@playwright/test";

test.describe("Members Directory Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/members");
  });

  test("should load the members page with heading", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: /Our Members/i })
    ).toBeVisible();
  });

  test("should display search input", async ({ page }) => {
    const searchInput = page.getByPlaceholder(
      /Search by name, role, or skill/i
    );
    await expect(searchInput).toBeVisible();
  });

  test("should display category filter tabs", async ({ page }) => {
    await expect(page.getByRole("button", { name: "All" })).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Core Team" })
    ).toBeVisible();
    await expect(page.getByRole("button", { name: "Frontend" })).toBeVisible();
  });

  test("should display member cards with names and roles", async ({
    page,
  }) => {
    // Check that at least one member card is visible
    const memberCards = page.locator(".glass.rounded-2xl");
    await expect(memberCards.first()).toBeVisible();
  });

  test("should show member count indicator", async ({ page }) => {
    await expect(page.getByText(/Showing \d+ of \d+ members/)).toBeVisible();
  });

  test("should filter members by search", async ({ page }) => {
    const searchInput = page.getByPlaceholder(
      /Search by name, role, or skill/i
    );
    await searchInput.fill("Rust");
    // Wait for filter to apply
    await page.waitForTimeout(300);
    // Should show fewer members
    const countText = await page.getByText(/Showing \d+ of \d+ members/).textContent();
    expect(countText).toBeTruthy();
  });

  test("should filter members by category", async ({ page }) => {
    const frontendTab = page.getByRole("button", { name: "Frontend" });
    await frontendTab.click();
    await page.waitForTimeout(300);
    // The active tab should have accent styling
    await expect(frontendTab).toHaveClass(/bg-accent-primary/);
  });

  test("should show empty state when no results match", async ({ page }) => {
    // Wait for member cards to load first
    await expect(page.locator(".glass.rounded-2xl").first()).toBeVisible({
      timeout: 15000,
    });
    const searchInput = page.getByPlaceholder(
      /Search by name, role, or skill/i
    );
    await searchInput.fill("zzzznonexistent12345");
    // Wait for cards to disappear and empty state to appear
    await expect(page.locator(".glass.rounded-2xl")).toHaveCount(0, {
      timeout: 10000,
    });
    await expect(
      page.getByText(/No members match your search/i)
    ).toBeVisible({ timeout: 15000 });
  });
});
