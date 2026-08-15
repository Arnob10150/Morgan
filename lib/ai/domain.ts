/**
 * A cheap relevance gate applied before similarity is trusted.
 *
 * Embeddings match on word overlap, so "what is the weather in Dhaka?" scores
 * against the office address purely because both mention Dhaka. Similarity
 * cannot tell those apart — but the *intent* is obviously off-topic, and a
 * short keyword check catches it for free.
 */

/** Subjects this site can never speak to, however well the words overlap. */
const OFF_TOPIC = [
  "weather", "temperature", "forecast", "rain", "climate",
  "flight", "hotel", "restaurant", "visa", "passport",
  "poem", "joke", "story", "song", "recipe",
  "capital of", "population of", "president", "prime minister",
  "bitcoin", "stock price", "football", "cricket score",
];

/** Vocabulary that marks a question as plausibly about this business. */
const ON_TOPIC = [
  "garment", "apparel", "fabric", "textile", "cotton", "knit", "woven", "sweater",
  "yarn", "gsm", "shirt", "t-shirt", "polo", "hoodie", "trouser", "dress", "towel",
  "bed sheet", "cushion", "curtain", "order", "moq", "quantity", "price", "quote",
  "cost", "sample", "lead time", "delivery", "ship", "export", "factory", "produce",
  "manufacture", "sourcing", "supplier", "vendor", "buyer", "quality", "inspection",
  "certification", "certified", "compliance", "organic", "recycled", "sustainable",
  "contact", "email", "phone", "address", "office", "located", "location", "hours",
  "company", "business", "morgan", "you", "your",
];

/**
 * Returns false only when a question is clearly about something this site
 * cannot answer. Deliberately permissive: the confidence floor handles genuine
 * near-misses, and wrongly blocking a real buyer question is the worse error.
 */
/**
 * Very short, very common openers ("who are you?") carry too few tokens to
 * embed distinctly — they land in the noise regardless of chunk wording. They
 * are stable and few, so they are routed directly to the right chunk.
 */
const DIRECT_ROUTES: { pattern: RegExp; chunkId: string }[] = [
  { pattern: /^\s*who (are|r) (you|u)\s*\??$/i, chunkId: "company-overview" },
  { pattern: /^\s*what (do|can) you do\s*\??$/i, chunkId: "faq-buying-house" },
  { pattern: /^\s*what is this\s*\??$/i, chunkId: "company-overview" },
  { pattern: /^\s*help\s*\??$/i, chunkId: "faq-buying-house" },
  { pattern: /^\s*(hi|hey|hello|good (morning|afternoon|evening))[\s!.]*$/i, chunkId: "faq-greeting" },
  // "Where are you?" and "tell me about the company" are asked constantly and
  // phrased in only a handful of ways, so they are matched outright rather than
  // left to compete with longer passages on similarity alone.
  { pattern: /\bwhere (are|is) (you|your|the) (located|office|company|based)?/i, chunkId: "contact" },
  { pattern: /\bwhere.*\b(located|based|address|office)\b/i, chunkId: "contact" },
  { pattern: /\b(your|the) address\b/i, chunkId: "contact" },
  { pattern: /\b(when are you open|opening hours|office hours|what time.*open)\b/i, chunkId: "contact" },
  { pattern: /\b(phone number|email address|how (do|can) i (contact|reach|call|email))\b/i, chunkId: "contact" },
  { pattern: /\btell me about (your|the) (company|business|firm)\b/i, chunkId: "company-overview" },
  { pattern: /\babout (your|the) company\b/i, chunkId: "company-overview" },
  { pattern: /\bcompany (profile|background|history)\b/i, chunkId: "company-overview" },
];

/** Returns the chunk id a short stock question should map to, if any. */
export function directRoute(question: string): string | undefined {
  return DIRECT_ROUTES.find((route) => route.pattern.test(question))?.chunkId;
}

export function isPlausiblyOnTopic(question: string): boolean {
  const lower = question.toLowerCase();

  if (OFF_TOPIC.some((term) => lower.includes(term))) return false;

  // Anything with an explicit route is on-topic by definition — greetings and
  // stock openers carry no business vocabulary but are clearly for us.
  if (directRoute(question)) return true;

  // A question with no business vocabulary at all is almost certainly not ours.
  return ON_TOPIC.some((term) => lower.includes(term));
}
