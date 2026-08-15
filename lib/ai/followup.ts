/**
 * Resolves short follow-up questions against the previous exchange.
 *
 * "And lead times for that?" carries almost no searchable content on its own,
 * so we prepend the previous topic before embedding. This is simple string
 * work — no extra model, no conversation "memory" beyond the last topic.
 */

/** Openers that signal the question continues the previous one. */
const CONTINUATION = /^(and|what about|how about|ok|okay|also|then|so)\b/i;

/** Pronouns that only make sense with a prior subject. */
const REFERS_BACK = /\b(that|it|those|them|this|these)\b/i;

export function isFollowUp(question: string): boolean {
  const trimmed = question.trim();
  const wordCount = trimmed.split(/\s+/).filter(Boolean).length;

  if (wordCount <= 3) return true;
  if (CONTINUATION.test(trimmed)) return true;
  return wordCount <= 8 && REFERS_BACK.test(trimmed);
}

/**
 * Produces the text to embed. When the question looks like a follow-up, the
 * previous topic is prepended so retrieval has something concrete to match.
 */
export function resolveQuery(question: string, previousTopic?: string): string {
  if (!previousTopic || !isFollowUp(question)) return question;
  return `${previousTopic}: ${question}`;
}
