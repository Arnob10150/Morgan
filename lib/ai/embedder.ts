import type { ContentIndex } from "./types";

/**
 * Lazily loads the embedding model and the prebuilt index.
 *
 * Nothing here runs until a visitor actually types a question — the model is
 * never part of the page load. Both loads are memoised, so a second question
 * costs only the ~20 ms embedding pass.
 */

const MODEL = "Xenova/all-MiniLM-L6-v2";
const INDEX_URL = "/ai/content-index.json";

type FeatureExtractor = (
  text: string,
  options: { pooling: "mean"; normalize: boolean },
) => Promise<{ data: ArrayLike<number> }>;

let extractorPromise: Promise<FeatureExtractor> | null = null;
let indexPromise: Promise<ContentIndex> | null = null;

export type LoadProgress = { status: string; progress?: number };

/** Loads (once) the ONNX feature-extraction pipeline. */
async function loadExtractor(onProgress?: (update: LoadProgress) => void): Promise<FeatureExtractor> {
  // Imported dynamically so the WASM runtime never enters the main bundle and
  // never executes during server rendering.
  const { pipeline, env } = await import("@huggingface/transformers");

  env.allowLocalModels = false;
  env.useBrowserCache = true;

  // Single-threaded avoids needing cross-origin isolation, which would break
  // the site's Google Fonts and embedded media. Proxy is disabled too: without
  // it the runtime picks the smaller, non-asyncify WASM build.
  const wasm = env.backends?.onnx?.wasm;
  if (wasm) {
    wasm.numThreads = 1;
    wasm.proxy = false;
  }

  const extractor = await pipeline("feature-extraction", MODEL, {
    dtype: "q8",
    progress_callback: (update: { status?: string; progress?: number }) => {
      onProgress?.({ status: update.status ?? "loading", progress: update.progress });
    },
  });

  return extractor as unknown as FeatureExtractor;
}

async function loadIndex(): Promise<ContentIndex> {
  const response = await fetch(INDEX_URL);
  if (!response.ok) throw new Error(`Content index unavailable (${response.status})`);
  return (await response.json()) as ContentIndex;
}

/** Warms both the model and the index; safe to call repeatedly. */
export async function prepare(onProgress?: (update: LoadProgress) => void): Promise<{
  embed: (text: string) => Promise<Float32Array>;
  index: ContentIndex;
}> {
  extractorPromise ??= loadExtractor(onProgress);
  indexPromise ??= loadIndex();

  let extractor: FeatureExtractor;
  let index: ContentIndex;
  try {
    [extractor, index] = await Promise.all([extractorPromise, indexPromise]);
  } catch (error) {
    // Let a later attempt retry from scratch rather than caching the failure.
    extractorPromise = null;
    indexPromise = null;
    throw error;
  }

  const embed = async (text: string) => {
    const output = await extractor(text, { pooling: "mean", normalize: true });
    return Float32Array.from(output.data);
  };

  return { embed, index };
}
