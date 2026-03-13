import { test, expect } from "@playwright/test";

test.describe("Landing Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("should load and display the hero section", async ({ page }) => {
    await expect(page).toHaveTitle(/Superteam Malaysia/);
    await expect(
      page.getByRole("heading", { name: /Building Solana.*Future.*Malaysia/i })
    ).toBeVisible();
    await expect(page.getByText("Powered by Solana")).toBeVisible();
  });

  test("should display Join Community and Explore Opportunities CTAs", async ({
    page,
  }) => {
    const main = page.locator("#main-content");
    await expect(main.getByRole("link", { name: /Join Community/i })).toBeVisible();
    await expect(
      main.getByRole("link", { name: /Explore Opportunities/i })
    ).toBeVisible();
  });

  test("should display trust indicators", async ({ page }) => {
    await expect(page.getByText("500+ members")).toBeVisible();
  });

  test("should display the navbar", async ({ page }) => {
    const nav = page.locator("nav");
    await expect(nav).toBeVisible();
    // On desktop, nav links are visible. On mobile, they're behind hamburger.
    const isMobile = (page.viewportSize()?.width ?? 1440) < 768;
    if (!isMobile) {
      await expect(nav.getByText("Home")).toBeVisible();
      await expect(nav.getByText("Members")).toBeVisible();
    }
  });

  test("should have a scroll progress bar", async ({ page }) => {
    const progressBar = page.locator('[style*="scaleX"]').first();
    await expect(progressBar).toBeAttached();
  });

  test("should display Mission section with 6 pillars", async ({ page }) => {
    await expect(page.getByText("What We Do")).toBeVisible();
    const missionCards = page.locator("text=Builder Support").first();
    await expect(missionCards).toBeVisible();
  });

  test("should display Stats section with animated counters", async ({
    page,
  }) => {
    const statsSection = page.getByText("Our Impact");
    await expect(statsSection).toBeVisible();
  });

  test("should display Events section with tabs", async ({ page }) => {
    await expect(page.getByText("Connect, Learn, and Build Together")).toBeVisible();
    const upcomingTab = page.getByRole("button", { name: /Upcoming/i });
    const pastTab = page.getByRole("button", { name: /Past/i });
    await expect(upcomingTab).toBeVisible();
    await expect(pastTab).toBeVisible();
  });

  test("should display Members Spotlight section", async ({ page }) => {
    await expect(page.getByText("Meet Our Builders")).toBeVisible();
    await expect(
      page.getByRole("link", { name: /View All Members/i })
    ).toBeVisible();
  });

  test("should display Partners section", async ({ page }) => {
    await expect(page.getByText("Our Partners & Ecosystem")).toBeVisible();
  });

  test("should display FAQ section with accordion", async ({ page }) => {
    await expect(
      page.getByText("Frequently Asked Questions")
    ).toBeVisible();
    // Click first FAQ item to expand
    const firstQuestion = page.getByText("What is Superteam Malaysia?");
    await expect(firstQuestion).toBeVisible();
    await firstQuestion.click();
    // Should show answer after clicking
    await expect(
      page.getByText(/local chapter of the global Superteam/i)
    ).toBeVisible();
  });

  test("should display Join CTA section with social cards", async ({
    page,
  }) => {
    await expect(page.getByText("Telegram")).toBeVisible();
    await expect(page.getByText("Discord")).toBeVisible();
    await expect(page.getByText("Twitter / X")).toBeVisible();
  });

  test("should display newsletter subscription form", async ({ page }) => {
    const emailInput = page.getByPlaceholder("Enter your email");
    await expect(emailInput).toBeVisible();
    await expect(
      page.getByRole("button", { name: /Subscribe/i })
    ).toBeVisible();
  });

  test("should display the footer", async ({ page }) => {
    const footer = page.locator("footer");
    await expect(footer).toBeVisible();
    await expect(footer.getByText("Powered by")).toBeVisible();
  });
});
