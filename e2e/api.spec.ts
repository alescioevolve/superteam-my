import { test, expect } from "@playwright/test";

test.describe("Newsletter API", () => {
  test("should accept valid email subscription", async ({ request }) => {
    const response = await request.post("/api/newsletter", {
      data: { email: "test@example.com" },
    });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.message).toBe("Successfully subscribed!");
  });

  test("should reject invalid email", async ({ request }) => {
    const response = await request.post("/api/newsletter", {
      data: { email: "not-an-email" },
    });
    expect(response.status()).toBe(400);
    const body = await response.json();
    expect(body.error).toBeTruthy();
  });

  test("should reject empty body", async ({ request }) => {
    const response = await request.post("/api/newsletter", {
      data: {},
    });
    expect(response.status()).toBe(400);
  });

  test("should reject missing email field", async ({ request }) => {
    const response = await request.post("/api/newsletter", {
      data: { name: "John" },
    });
    expect(response.status()).toBe(400);
  });
});
