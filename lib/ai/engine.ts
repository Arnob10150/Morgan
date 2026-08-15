import { compose, type ComposedAnswer } from "./compose";
import { prepare, type LoadProgress } from "./embedder";
import { resolveQuery } from "./followup";
import { retrieve } from "./retrieve";
import type { ContentIndex } from "./types";

/**
 * Orchestrates the semantic engine for the widget.
 *
 * The single rule this module exists to guarantee: the assistant must never
 * break. Any failure here is reported as `unavailable`, and the caller falls
 * back to the original keyword answers.
 */

export type EngineStatus = "idle" | "loading" | "ready" | "unavailable";

type Engine = {
  embed: (text: string) => Promise<Float32Array>;
  index: ContentIndex;
};

let engine: Engine | null = null;
let loading: Promise<Engine> | null = null;
/** Once the engine is known to be unusable, stop retrying for this session. */
let disabled = false;

export function isDisabled(): boolean {
  return disabled;
}

export async function loadEngine(onProgress?: (update: LoadProgress) => void): Promise<Engine> {
  if (engine) return engine;
  if (disabled) throw new Error("Semantic engine unavailable");

  loading ??= prepare(onProgress)
    .then((ready) => {
      engine = ready;
      return ready;
    })
    .catch((error: unknown) => {
      disabled = true;
      loading = null;
      throw error;
    });

  return loading;
}

/**
 * Answers a question, or returns null when the engine cannot be used — the
 * caller then serves the keyword reply instead.
 */
export async function answer(
  question: string,
  previousTopic?: string,
): Promise<ComposedAnswer | null> {
  if (disabled) return null;

  try {
    const { embed, index } = await loadEngine();
    const query = resolveQuery(question, previousTopic);
    const vector = await embed(query);
    return compose(retrieve(vector, index, 3, query));
  } catch {
    // Never surface an AI failure to the visitor.
    return null;
  }
}

/**
 * Starts loading in the background so the answer is ready the moment the
 * visitor presses Enter. Failures are swallowed; this is only ever a warm-up.
 */
export function warmUp(onProgress?: (update: LoadProgress) => void): void {
  if (engine || disabled) return;
  void loadEngine(onProgress).catch(() => undefined);
}
