/**
 * Prints the top-ranked chunks for one question, with scores.
 * Usage: node scripts/ai/debug-query.mjs "where are you located?"
 */
import fs from "node:fs";

const question = process.argv[2];
if (!question) {
  console.error('Usage: node scripts/ai/debug-query.mjs "your question"');
  process.exit(1);
}

const index = JSON.parse(fs.readFileSync("public/ai/content-index.json", "utf8"));
const { pipeline } = await import("@huggingface/transformers");
const embed = await pipeline("feature-extraction", index.model, { dtype: "fp32" });

const output = await embed(question, { pooling: "mean", normalize: true });
const query = Float32Array.from(output.data);

function cosine(a, b) {
  let dot = 0;
  let magA = 0;
  let magB = 0;
  for (let i = 0; i < a.length; i += 1) {
    dot += a[i] * b[i];
    magA += a[i] * a[i];
    magB += b[i] * b[i];
  }
  return dot / (Math.sqrt(magA) * Math.sqrt(magB) || 1);
}

const ranked = index.chunks
  .map((chunk) => {
    const restored = new Float32Array(chunk.vector.length);
    for (let i = 0; i < chunk.vector.length; i += 1) restored[i] = chunk.vector[i] / chunk.scale;
    return { id: chunk.id, title: chunk.title, score: cosine(query, restored) };
  })
  .sort((a, b) => b.score - a.score)
  .slice(0, 8);

console.log(`\nQ: ${question}\n`);
for (const hit of ranked) {
  console.log(`  ${hit.score.toFixed(3)}  ${hit.id.padEnd(28)} ${hit.title}`);
}
