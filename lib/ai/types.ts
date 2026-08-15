/** Shared types for the retrieval layer, used by both the build script and the browser. */

/** One retrievable unit of Morgan Design knowledge. */
export type AiChunk = {
  id: string;
  /** The prose that is embedded and shown to the visitor. */
  text: string;
  /** Human-readable source, e.g. "Knit" or "Quality Assurance". */
  title: string;
  /** Where the visitor should go to read more. */
  href: string;
  /** Grouping used for follow-up suggestions and debugging. */
  category: "product" | "process" | "certification" | "company" | "contact" | "faq";
  /** Extra phrasings a buyer might use, embedded alongside the text. */
  keywords?: string[];
};

/** A chunk plus its quantized vector, as shipped in content-index.json. */
export type IndexedChunk = AiChunk & {
  /** int8-quantized embedding; divide by `scale` to recover floats. */
  vector: number[];
  scale: number;
};

export type ContentIndex = {
  /** Model the vectors were produced with; a mismatch invalidates the index. */
  model: string;
  dimensions: number;
  builtAt: string;
  chunks: IndexedChunk[];
};

/** A scored retrieval hit. */
export type Retrieved = {
  chunk: AiChunk;
  /** Cosine similarity in [-1, 1]; ~1 is a strong match. */
  score: number;
};
