/**
 * End-to-end smoke test of the assistant in a real browser.
 *
 * Verifies the two properties that matter most:
 *   1. no AI bytes are fetched on first paint;
 *   2. a question the old keyword bot could not answer now gets a real answer.
 *
 * Usage: node scripts/ai/browser-check.mjs [baseURL]
 */
import { chromium } from "@playwright/test";

const baseURL = process.argv[2] ?? "http://127.0.0.1:3000";
const QUESTION = "do you do organic cotton?";

const browser = await chromium.launch({ channel: "msedge" });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

const aiRequests = [];
page.on("request", (request) => {
  const url = request.url();
  if (/huggingface\.co|\.onnx|content-index\.json/.test(url)) aiRequests.push(url);
});
page.on("response", async (response) => {
  const url = response.url();
  if (!/huggingface\.co|\.onnx|\.wasm|content-index\.json/.test(url)) return;
  const length = Number(response.headers()["content-length"] ?? 0);
  if (length > 0) {
    console.log(`  ${(length / 1024 / 1024).toFixed(2)} MB  ${url.split("/").slice(-2).join("/")}`);
  }
});

await page.goto(baseURL, { waitUntil: "domcontentloaded", timeout: 90_000 });
await page.waitForTimeout(4000);
console.log(`AI requests before opening chat: ${aiRequests.length} (expected 0)`);

await page.locator(".ai-chat-launcher").click();
await page.waitForTimeout(1000);

await page.locator(".ai-chat-input input").fill(QUESTION);
await page.locator(".ai-chat-input button[type=submit]").click();

// The model downloads on first use. An answer has arrived only when neither
// the progress bubble nor the typing bubble is on screen any more.
const started = Date.now();
await page.waitForFunction(
  () =>
    document.querySelectorAll(".ai-chat-loading, .ai-chat-bubble-typing").length === 0 &&
    document.querySelectorAll(".ai-chat-bubble-bot").length >= 2,
  undefined,
  { timeout: 300_000 },
);
console.log(`answered after ${((Date.now() - started) / 1000).toFixed(1)}s (first load)`);

const answer = await page.locator(".ai-chat-bubble-bot").last().innerText();
console.log(`\nQ: ${QUESTION}\nA: ${answer.replace(/\s+/g, " ").slice(0, 240)}\n`);

const indexFetched = aiRequests.some((url) => url.includes("content-index.json"));
const modelFetched = aiRequests.some((url) => /huggingface\.co|\.onnx/.test(url));
console.log(`index fetched: ${indexFetched}, model fetched: ${modelFetched}`);

await page.screenshot({ path: "ai-check.png" });

// Second visit in the same browser profile: the model should come from cache.
console.log("\n── Repeat visit (warm cache) ──");
await page.reload({ waitUntil: "domcontentloaded" });
await page.waitForTimeout(2500);
await page.locator(".ai-chat-launcher").click();
await page.waitForTimeout(600);
await page.locator(".ai-chat-input input").fill("what is your minimum order quantity?");

const warmStart = Date.now();
const priorBubbles = await page.locator(".ai-chat-bubble-bot").count();
await page.locator(".ai-chat-input button[type=submit]").click();
await page.waitForFunction(
  (before) =>
    document.querySelectorAll(".ai-chat-loading, .ai-chat-bubble-typing").length === 0 &&
    document.querySelectorAll(".ai-chat-bubble-bot").length > before,
  priorBubbles,
  { timeout: 120_000 },
);
console.log(`answered after ${((Date.now() - warmStart) / 1000).toFixed(1)}s (cached)`);
console.log(await page.locator(".ai-chat-bubble-bot").last().innerText());

await browser.close();
