/**
 * Sanity-checks retrieval against buyer questions the old keyword bot fails.
 *
 * Usage: npm run ai:eval
 *
 * This is a build-time harness, not a shipped feature — it exists so changes to
 * the chunks or the confidence floor can be judged on evidence.
 */
import fs from "node:fs";
import { register } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";

register(pathToFileURL(path.resolve("scripts/ai/ts-resolver.mjs")));

const { retrieve, CONFIDENCE_FLOOR } = await import(
  pathToFileURL(path.resolve("lib/ai/retrieve.ts")).href
);
const { compose } = await import(pathToFileURL(path.resolve("lib/ai/compose.ts")).href);

const index = JSON.parse(fs.readFileSync("public/ai/content-index.json", "utf8"));

const { pipeline } = await import("@huggingface/transformers");
const embed = await pipeline("feature-extraction", index.model, { dtype: "fp32" });

/** Buyer questions that must be answered, with the chunk id we expect. */
const SHOULD_ANSWER = [
  ["do you do organic cotton?", "faq-fabric-capability"],
  ["how fast can you ship?", "faq-lead-time"],
  ["what is your minimum order quantity?", "faq-moq"],
  ["what GSM cotton do you have?", "faq-fabric-capability"],
  ["can you make hoodies?", "faq-garment-types"],
  ["do you make bed sheets?", null],
  ["are your factories audited?", null],
  ["how do I get a price?", "faq-get-quote"],
  ["where are you located?", "contact"],
  ["can I get a sample first?", "faq-sampling"],
  ["who are you?", null],
  ["do you work with recycled fabric?", null],
  ["what payment terms do you offer?", "faq-payment"],
  ["how long have you been in business?", "company-overview"],
  ["what is your address?", "contact"],
  ["tell me about your company", "company-overview"],
];

/** Off-topic questions that must be declined rather than answered wrongly. */
const SHOULD_DECLINE = [
  "what is the weather in Dhaka?",
  "do you sell mobile phones?",
  "book me a flight to London",
  "what is the capital of France?",
  "can you write me a poem?",
];

let passed = 0;
let failed = 0;

console.log("\n── Should answer ─────────────────────────────");
for (const [question, expectedId] of SHOULD_ANSWER) {
  const output = await embed(question, { pooling: "mean", normalize: true });
  const hits = retrieve(Float32Array.from(output.data), index, 3, question);
  const answer = compose(hits);
  const top = hits[0];

  const correctChunk = !expectedId || top?.chunk.id === expectedId;
  const ok = answer.confident && correctChunk;
  ok ? (passed += 1) : (failed += 1);

  const detail = answer.confident
    ? `${top.score.toFixed(3)} ${top.chunk.id}`
    : "declined";
  console.log(`${ok ? "PASS" : "FAIL"}  ${question.padEnd(38)} ${detail}`);
  if (!ok && expectedId) console.log(`       expected: ${expectedId}`);
}

console.log("\n── Should decline ────────────────────────────");
for (const question of SHOULD_DECLINE) {
  const output = await embed(question, { pooling: "mean", normalize: true });
  const hits = retrieve(Float32Array.from(output.data), index, 3, question);
  const answer = compose(hits);
  const ok = !answer.confident;
  ok ? (passed += 1) : (failed += 1);

  const detail = answer.confident
    ? `answered with ${hits[0].chunk.id} (${hits[0].score.toFixed(3)})`
    : "declined";
  console.log(`${ok ? "PASS" : "FAIL"}  ${question.padEnd(38)} ${detail}`);
}

console.log(`\n${passed} passed, ${failed} failed (floor ${CONFIDENCE_FLOOR}).`);
process.exitCode = failed > 0 ? 1 : 0;
