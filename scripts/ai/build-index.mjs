/**
 * Embeds every knowledge chunk once, at build time, into a static index the
 * browser can search without a server.
 *
 * Usage: npm run ai:index
 *
 * Vectors are int8-quantized (~4x smaller) which costs nothing measurable in
 * ranking quality at this corpus size.
 */
import fs from "node:fs";
import { register } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";

const MODEL = "Xenova/all-MiniLM-L6-v2";
const OUTPUT = "public/ai/content-index.json";
const PROFILE = "content/company-profile.txt";

/**
 * `lib/ai/chunks.ts` imports `app/content.ts` with an extensionless specifier,
 * the same way the bundler does. Node strips the types but will not guess the
 * extension, so a small resolver hook fills that gap.
 */
register(pathToFileURL(path.resolve("scripts/ai/ts-resolver.mjs")));

const { buildChunks, embeddableText } = await import(
  pathToFileURL(path.resolve("lib/ai/chunks.ts")).href
);

const companyProfile = fs.existsSync(PROFILE) ? fs.readFileSync(PROFILE, "utf8") : "";
if (!companyProfile) {
  console.warn(`No ${PROFILE} found — run scripts/ai/extract-pdf.mjs first to include it.`);
}

const chunks = buildChunks(companyProfile);
console.log(`Embedding ${chunks.length} chunks with ${MODEL} …`);

const { pipeline } = await import("@huggingface/transformers");
const embed = await pipeline("feature-extraction", MODEL, { dtype: "fp32" });

const indexed = [];
for (const chunk of chunks) {
  const output = await embed(embeddableText(chunk), { pooling: "mean", normalize: true });
  const vector = Array.from(output.data);

  // Quantize to int8 against the largest magnitude in this vector.
  const peak = vector.reduce((max, value) => Math.max(max, Math.abs(value)), 0) || 1;
  const scale = 127 / peak;

  indexed.push({
    ...chunk,
    vector: vector.map((value) => Math.round(value * scale)),
    scale,
  });
}

const dimensions = indexed[0]?.vector.length ?? 0;
const index = {
  model: MODEL,
  dimensions,
  builtAt: new Date().toISOString(),
  chunks: indexed,
};

fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
fs.writeFileSync(OUTPUT, JSON.stringify(index), "utf8");

const kilobytes = Math.round(fs.statSync(OUTPUT).size / 1024);
console.log(`Wrote ${indexed.length} chunks (${dimensions} dims) -> ${OUTPUT} [${kilobytes} KB]`);
