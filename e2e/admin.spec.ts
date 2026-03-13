import { test, expect } from "@playwright/test";

test.describe("Admin Panel", () => {
  test("should display admin dashboard with stats", async ({ page }) => {
    await page.goto("/admin");
    await expect(
      page.getByRole("heading", { name: /Admin Dashboard/i })
    ).toBeVisible();
    await expect(page.getByText("Total Members")).toBeVisible();
    await expect(page.getByText("Active Events")).toBeVisible();
    await expect(page.getByText("Partners").first()).toBeVisible();
    await expect(page.getByText("Testimonials")).toBeVisible();
  });

  test("should display content management cards", async ({ page }) => {
    await page.goto("/admin");
    await expect(page.getByText("Content Management")).toBeVisible();
    await expect(page.getByText(/Manage member profiles/)).toBeVisible();
    await expect(page.getByText(/Manage events and Luma/)).toBeVisible();
    await expect(page.getByText(/Manage partner logos/)).toBeVisible();
  });

  test("should display quick actions", async ({ page }) => {
    await page.goto("/admin");
    await expect(page.getByText("Quick Actions")).toBeVisible();
    await expect(page.getByText("+ Add Member")).toBeVisible();
    await expect(page.getByText("+ Add Event")).toBeVisible();
    await expect(page.getByText("+ Add Partner")).toBeVisible();
  });

  test("should display admin members page with table", async ({ page }) => {
    await page.goto("/admin/members");
    await expect(
      page.getByRole("heading", { name: /Members/i })
    ).toBeVisible();
    await expect(page.getByText(/members total/)).toBeVisible();
    await expect(page.getByText("Add Member")).toBeVisible();
  });

  test("should display admin events page", async ({ page }) => {
    await page.goto("/admin/events");
    await expect(
      page.getByRole("heading", { name: /Events/i })
    ).toBeVisible();
    await expect(page.getByText(/events total/)).toBeVisible();
    await expect(page.getByText("Add Event")).toBeVisible();
  });

  test("should display admin partners page", async ({ page }) => {
    await page.goto("/admin/partners");
    await expect(
      page.getByRole("heading", { name: /Partners/i })
    ).toBeVisible();
    await expect(page.getByText(/partners total/)).toBeVisible();
    await expect(page.getByText("Add Partner")).toBeVisible();
  });

  test("admin members page should have back link to admin", async ({
    page,
  }) => {
    await page.goto("/admin/members");
    const backLink = page.locator('a[href="/admin"]').first();
    await backLink.click();
    await page.waitForURL("/admin");
    await expect(page).toHaveURL("/admin");
  });
});
