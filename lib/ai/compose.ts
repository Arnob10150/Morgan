import type { Retrieved } from "./types";

export type ComposedAnswer = {
  text: string;
  action?: { label: string; href: string };
  sources: { title: string; href: string }[];
  /** False when nothing cleared the confidence floor. */
  confident: boolean;
};

/**
 * Answers are assembled from Morgan's own approved copy — never generated.
 * That is a deliberate constraint: an invented MOQ, price or lead time on a
 * sourcing agent's site would be a commercial misrepresentation.
 */

const NO_ANSWER =
  "I don't have that detail on hand. Our team can answer it directly — send them your question and they'll come back to you.";

/** A close second hit is worth appending; a distant one only adds noise. */
const SUPPORTING_MARGIN = 0.08;

function actionLabelFor(title: string, href: string): string {
  if (href === "/contact-us") return "Contact Us";
  if (href === "/products") return "View All Products";
  if (href.startsWith("/products/")) return `View ${title}`;
  if (href === "/our-process") return "See Our Process";
  if (href === "/about-us") return "About Morgan Design";
  return "Read More";
}

export function compose(hits: Retrieved[]): ComposedAnswer {
  if (hits.length === 0) {
    return {
      text: NO_ANSWER,
      action: { label: "Contact Us", href: "/contact-us" },
      sources: [],
      confident: false,
    };
  }

  const [best, ...rest] = hits;
  const parts = [best.chunk.text];

  // Add a second chunk only when it is nearly as relevant and says something new.
  const supporting = rest.find(
    (hit) => best.score - hit.score <= SUPPORTING_MARGIN && hit.chunk.id !== best.chunk.id,
  );
  if (supporting) parts.push(supporting.chunk.text);

  const sources = [best, ...(supporting ? [supporting] : [])].map((hit) => ({
    title: hit.chunk.title,
    href: hit.chunk.href,
  }));

  return {
    text: parts.join("\n\n"),
    action: {
      label: actionLabelFor(best.chunk.title, best.chunk.href),
      href: best.chunk.href,
    },
    sources,
    confident: true,
  };
}
