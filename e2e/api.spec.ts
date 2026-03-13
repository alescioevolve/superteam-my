import { test, expect } from "@playwright/test";

test.describe("Newsletter API", () => {
  test.describe.configure({ mode: "serial" });

  // --- Happy Path ---
  test("should accept valid email and return 200", async ({ request }) => {
    const uniqueEmail = `test-${Date.now()}@example.com`;
    const response = await request.post("/api/newsletter", {
      data: { email: uniqueEmail },
    });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.message).toMatch(/subscribed/i);
  });

  test("should handle duplicate email gracefully", async ({ request }) => {
    const email = `duplicate-${Date.now()}@example.com`;
    // First subscription
    const first = await request.post("/api/newsletter", {
      data: { email },
    });
    expect(first.status()).toBe(200);

    // Second subscription with same email
    const second = await request.post("/api/newsletter", {
      data: { email },
    });
    expect(second.status()).toBe(200);
    const body = await second.json();
    expect(body.message).toMatch(/already subscribed/i);
  });

  // --- Validation Errors ---
  test("should reject invalid email format", async ({ request }) => {
    const response = await request.post("/api/newsletter", {
      data: { email: "not-an-email" },
    });
    expect(response.status()).toBe(400);
    const body = await response.json();
    expect(body.error).toBeTruthy();
  });

  test("should reject empty string email", async ({ request }) => {
    const response = await request.post("/api/newsletter", {
      data: { email: "" },
    });
    expect(response.status()).toBe(400);
  });

  test("should reject email without domain", async ({ request }) => {
    const response = await request.post("/api/newsletter", {
      data: { email: "user@" },
    });
    expect(response.status()).toBe(400);
  });

  test("should reject email without username", async ({ request }) => {
    const response = await request.post("/api/newsletter", {
      data: { email: "@domain.com" },
    });
    expect(response.status()).toBe(400);
  });

  test("should reject email with spaces", async ({ request }) => {
    const response = await request.post("/api/newsletter", {
      data: { email: "user @example.com" },
    });
    expect(response.status()).toBe(400);
  });

  // --- Missing/Malformed Data ---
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

  test("should reject number as email", async ({ request }) => {
    const response = await request.post("/api/newsletter", {
      data: { email: 12345 },
    });
    expect(response.status()).toBe(400);
  });

  test("should reject null as email", async ({ request }) => {
    const response = await request.post("/api/newsletter", {
      data: { email: null },
    });
    expect(response.status()).toBe(400);
  });

  test("should reject boolean as email", async ({ request }) => {
    const response = await request.post("/api/newsletter", {
      data: { email: true },
    });
    expect(response.status()).toBe(400);
  });

  test("should reject array as email", async ({ request }) => {
    const response = await request.post("/api/newsletter", {
      data: { email: ["a@b.com"] },
    });
    expect(response.status()).toBe(400);
  });

  // --- Edge Cases ---
  test("should accept email with plus addressing", async ({ request }) => {
    const response = await request.post("/api/newsletter", {
      data: { email: `test+${Date.now()}@example.com` },
    });
    expect(response.status()).toBe(200);
  });

  test("should accept email with subdomain", async ({ request }) => {
    const response = await request.post("/api/newsletter", {
      data: { email: `user-${Date.now()}@mail.example.co.uk` },
    });
    expect(response.status()).toBe(200);
  });

  test("should ignore extra fields in body", async ({ request }) => {
    const response = await request.post("/api/newsletter", {
      data: {
        email: `extra-${Date.now()}@example.com`,
        name: "John",
        phone: "123",
      },
    });
    expect(response.status()).toBe(200);
  });

  // --- HTTP Method ---
  test("should return 405 for GET request", async ({ request }) => {
    const response = await request.get("/api/newsletter");
    expect(response.status()).toBe(405);
  });
});
