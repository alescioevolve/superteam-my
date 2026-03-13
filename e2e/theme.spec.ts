import { test, expect } from "@playwright/test";

test.describe("Theme Toggle", () => {
  test("should set data-theme after hydration", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    // Wait for hydration to set the data-theme attribute
    await expect(html).toHaveAttribute("data-theme", /.+/, { timeout: 10000 });
    const theme = await html.getAttribute("data-theme");
    expect(["dark", "light"]).toContain(theme);
  });

  test("should toggle theme when theme button is clicked", async ({
    page,
  }) => {
    await page.goto("/");
    const html = page.locator("html");

    // Wait for hydration
    await expect(html).toHaveAttribute("data-theme", /.+/, { timeout: 10000 });

    // Button has aria-label "Switch to light mode" or "Switch to dark mode"
    const themeButton = page.getByRole("button", { name: /Switch to/i });
    await expect(themeButton).toBeVisible();

    const initialTheme = await html.getAttribute("data-theme");
    const expectedAfterToggle = initialTheme === "dark" ? "light" : "dark";

    // Click to toggle
    await themeButton.click();
    await expect(html).toHaveAttribute("data-theme", expectedAfterToggle);

    // Click to toggle back
    await page.getByRole("button", { name: /Switch to/i }).click();
    await expect(html).toHaveAttribute("data-theme", initialTheme!);
  });
});
