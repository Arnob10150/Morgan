import { expect, test } from "@playwright/test";

/**
 * The assistant's two non-negotiable properties:
 *   1. it costs nothing until a visitor actually opens it;
 *   2. it never breaks — with the model unreachable it still answers.
 *
 * Model requests are blocked by default so CI never downloads ~26 MB. The one
 * test that needs real inference is tagged @model and skipped unless
 * RUN_MODEL_TESTS is set.
 */

const MODEL_HOSTS = /huggingface\.co|cdn\.hf\.co|hf\.co/;

test("no AI is downloaded before the visitor opens the chat", async ({ page }) => {
  const aiRequests: string[] = [];
  page.on("request", (request) => {
    const url = request.url();
    if (MODEL_HOSTS.test(url) || url.includes("content-index.json")) aiRequests.push(url);
  });

  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(3000);

  expect(aiRequests, "AI assets must not load on first paint").toEqual([]);
  await expect(page.locator(".ai-chat-launcher")).toBeVisible();
});

test("falls back to keyword answers when the model cannot be reached", async ({ page }) => {
  // Simulate a blocked CDN, a failed download, or an offline visitor.
  await page.route(MODEL_HOSTS, (route) => route.abort());

  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.locator(".ai-chat-launcher").click();
  await expect(page.locator(".ai-chat-panel")).toBeVisible();

  await page.locator(".ai-chat-input input").fill("tell me about knit");
  await page.locator('.ai-chat-input button[type="submit"]').click();

  // The widget must still answer — degraded, never broken.
  const reply = page.locator(".ai-chat-bubble-bot").last();
  await expect(reply).toBeVisible({ timeout: 30_000 });
  await expect(reply).toContainText(/knit/i, { timeout: 30_000 });
});

test("conversation survives navigation", async ({ page }) => {
  await page.route(MODEL_HOSTS, (route) => route.abort());

  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.locator(".ai-chat-launcher").click();
  await page.locator(".ai-chat-input input").fill("tell me about knit");
  await page.locator('.ai-chat-input button[type="submit"]').click();
  await expect(page.locator(".ai-chat-bubble-user")).toContainText("tell me about knit");

  await page.goto("/about-us", { waitUntil: "domcontentloaded" });
  await page.locator(".ai-chat-launcher").click();

  await expect(
    page.locator(".ai-chat-bubble-user"),
    "the earlier question should still be in the panel",
  ).toContainText("tell me about knit");
});

test("@model answers a question the keyword list cannot match", async ({ page }) => {
  test.skip(!process.env.RUN_MODEL_TESTS, "Set RUN_MODEL_TESTS=1 to download the model.");
  test.setTimeout(300_000);

  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.locator(".ai-chat-launcher").click();

  // "organic" and "cotton" appear in no keyword list, so the old bot fell back.
  await page.locator(".ai-chat-input input").fill("do you do organic cotton?");
  await page.locator('.ai-chat-input button[type="submit"]').click();

  await page.waitForFunction(
    () =>
      document.querySelectorAll(".ai-chat-loading, .ai-chat-bubble-typing").length === 0 &&
      document.querySelectorAll(".ai-chat-bubble-bot").length >= 2,
    undefined,
    { timeout: 280_000 },
  );

  await expect(page.locator(".ai-chat-bubble-bot").last()).toContainText(/cotton|GOTS|organic/i);
});
