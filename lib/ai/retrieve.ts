import { directRoute, isPlausiblyOnTopic } from "./domain";
import type { ContentIndex, IndexedChunk, Retrieved } from "./types";

/**
 * Ranking is plain cosine similarity over ~32 chunks, which is far too small to
 * need an approximate-nearest-neighbour structure — a linear scan is under a
 * millisecond and keeps the code honest.
 */

/** Restores a quantized vector to unit-scale floats. */
function dequantize(chunk: IndexedChunk): Float32Array {
  const restored = new Float32Array(chunk.vector.length);
  for (let i = 0; i < chunk.vector.length; i += 1) {
    restored[i] = chunk.vector[i] / chunk.scale;
  }
  return restored;
}

function cosineSimilarity(a: Float32Array, b: Float32Array): number {
  let dot = 0;
  let magnitudeA = 0;
  let magnitudeB = 0;
  for (let i = 0; i < a.length; i += 1) {
    dot += a[i] * b[i];
    magnitudeA += a[i] * a[i];
    magnitudeB += b[i] * b[i];
  }
  const denominator = Math.sqrt(magnitudeA) * Math.sqrt(magnitudeB);
  return denominator === 0 ? 0 : dot / denominator;
}

/**
 * Absolute score above which a match is trusted outright.
 *
 * Short questions ("who are you?") embed weakly against any longer passage, so
 * an absolute floor alone would reject them even when the ranking is correct.
 */
export const CONFIDENCE_FLOOR = 0.28;

/** Nothing below this is ever shown, however it compares to its rivals. */
const ABSOLUTE_MINIMUM = 0.13;

/**
 * How far the best hit must lead the runner-up to be trusted below the floor.
 * A genuine short question ("who are you?") lands decisively on one chunk;
 * an off-topic question spreads a flat field of equally poor scores, so the
 * gap — not the raw score — is what separates them.
 */
const LEAD_RATIO = 1.4;

export function retrieve(
  queryVector: Float32Array,
  index: ContentIndex,
  limit = 3,
  question?: string,
): Retrieved[] {
  if (question !== undefined) {
    // Word overlap alone cannot separate "where are you located?" from "what is
    // the weather in Dhaka?" — both hit the office address. Intent can.
    if (!isPlausiblyOnTopic(question)) return [];

    // Stock openers are too short to embed distinctly; answer them directly.
    const routedId = directRoute(question);
    if (routedId) {
      const routed = index.chunks.find((chunk) => chunk.id === routedId);
      if (routed) return [{ chunk: routed, score: 1 }];
    }
  }

  const scored = index.chunks
    .map((chunk) => ({
      chunk,
      score: cosineSimilarity(queryVector, dequantize(chunk)),
    }))
    .sort((a, b) => b.score - a.score);

  const best = scored[0];
  if (!best || best.score < ABSOLUTE_MINIMUM) return [];

  // Confident either outright, or because it clearly outranks everything else.
  const runnerUp = scored[1]?.score ?? 0;
  const standsClear = runnerUp > 0 && best.score / runnerUp >= LEAD_RATIO;
  if (best.score < CONFIDENCE_FLOOR && !standsClear) return [];

  const cutoff = Math.min(CONFIDENCE_FLOOR, best.score * 0.82);
  return scored.slice(0, limit).filter((hit) => hit.score >= cutoff);
}
