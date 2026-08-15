/**
 * Runs a broad sweep of buyer questions through the retrieval pipeline and
 * prints the answer for each, so replies can be judged by reading them rather
 * than by score alone.
 *
 * Usage: node scripts/ai/ask-many.mjs
 */
import fs from "node:fs";
import { register } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";

register(pathToFileURL(path.resolve("scripts/ai/ts-resolver.mjs")));

const { retrieve } = await import(pathToFileURL(path.resolve("lib/ai/retrieve.ts")).href);
const { compose } = await import(pathToFileURL(path.resolve("lib/ai/compose.ts")).href);

const index = JSON.parse(fs.readFileSync("public/ai/content-index.json", "utf8"));
const { pipeline } = await import("@huggingface/transformers");
const embed = await pipeline("feature-extraction", index.model, { dtype: "fp32" });

const QUESTIONS = [
  // Products and capability
  "can you produce polo shirts?",
  "do you make kids clothing?",
  "what kind of sweaters do you export?",
  "do you supply towels and curtains?",
  "what weaves do you offer?",
  "is denim something you handle?",
  // Commercial
  "how much does it cost?",
  "what is the smallest order you accept?",
  "how long until delivery?",
  "can I see a sample before ordering?",
  "what are your payment terms?",
  // Compliance and quality
  "are you GOTS certified?",
  "how do you check quality?",
  "do you follow ethical labour standards?",
  "is your cotton sustainable?",
  // Company
  "how many factories do you work with?",
  "do you own a factory?",
  "how many years have you been exporting?",
  "which countries do you export to?",
  // Contact
  "what is your phone number?",
  "when are you open?",
  "how do I reach the product team?",
  // Vague or conversational
  "hello",
  "I need help with sourcing",
  "I want to start an order",
];

for (const question of QUESTIONS) {
  const output = await embed(question, { pooling: "mean", normalize: true });
  const hits = retrieve(Float32Array.from(output.data), index, 3, question);
  const answer = compose(hits);

  const label = answer.confident ? hits[0].chunk.id : "— declined";
  console.log(`\nQ: ${question}`);
  console.log(`   [${label}] ${answer.text.replace(/\s+/g, " ").slice(0, 165)}…`);
}
