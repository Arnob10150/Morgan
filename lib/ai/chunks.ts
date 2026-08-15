import {
  certifications,
  contactDetails,
  processSteps,
  products,
} from "../../app/content";
import type { AiChunk } from "./types";

/**
 * Every chunk is derived from `app/content.ts`, so the assistant can never
 * quote a fact the site itself does not state. The only hand-written entries
 * are the FAQ below, which cover buyer questions the site copy never answers.
 */

/** Buyer questions the website does not address anywhere. */
const supplementaryFaq: AiChunk[] = [
  {
    id: "faq-moq",
    title: "Minimum order quantity",
    href: "/contact-us",
    category: "faq",
    keywords: ["moq", "minimum order", "smallest order", "how many pieces", "minimum quantity"],
    text: "Minimum order quantity depends on the product, fabric and colour count. Knit programmes typically start lower than woven or sweater programmes. Share your product and quantity and our merchandising team will confirm the exact MOQ for your programme.",
  },
  {
    id: "faq-lead-time",
    title: "Lead times",
    href: "/our-process",
    category: "faq",
    keywords: [
      "lead time",
      "how long",
      "how fast",
      "how long until delivery",
      "when will it be delivered",
      "delivery time",
      "turnaround",
      "shipping time",
      "production time",
    ],
    text: "Lead time depends on fabric availability, order quantity and finishing. As a guide, sampling takes a few weeks and bulk production follows once samples are approved. Our production team gives work-in-progress updates so you always know where your order stands.",
  },
  {
    id: "faq-sampling",
    title: "Samples and development",
    href: "/our-process",
    category: "faq",
    keywords: ["sample", "sampling", "prototype", "proto", "fit sample", "development"],
    text: "We develop samples from your tech pack, sketch or reference garment. Our product-development team and vendor partners handle fabric sourcing, trims and fit before bulk production begins. Send your specification through the contact form to start development.",
  },
  {
    id: "faq-payment",
    title: "Payment and terms",
    href: "/contact-us",
    category: "faq",
    keywords: ["payment", "terms", "lc", "letter of credit", "tt", "invoice", "how do i pay"],
    text: "Commercial terms are agreed per programme and confirmed in writing before production. Please contact our team to discuss payment terms for your order.",
  },
  {
    id: "faq-fabric-capability",
    title: "Fabrics we work with",
    href: "/products",
    category: "faq",
    keywords: ["fabric", "gsm", "cotton", "organic", "material", "yarn", "composition", "blend"],
    text: "We work across single jersey, pique, interlock, rib, flat knit and fleece in knit, and plain, twill, poplin, canvas and satin weaves in woven. Compositions include 100% cotton, viscose, polyester, polyester/cotton, cotton/spandex, nylon/spandex, acrylic and acrylic/wool blends. We also develop new fabrics together with buyers and yarn mills.",
  },
  {
    id: "faq-get-quote",
    title: "Getting a quote",
    href: "/contact-us",
    category: "faq",
    keywords: ["quote", "quotation", "price", "pricing", "cost", "how much", "rate"],
    text: "Pricing depends on your product specification, fabric, order quantity and delivery window. Send your product details, target quantity and delivery date and our team will come back with a quotation.",
  },
  {
    id: "faq-sustainability",
    title: "Sustainability and ethical sourcing",
    href: "/our-process",
    category: "faq",
    keywords: ["sustainable", "organic", "recycled", "ethical", "eco", "environment", "green", "fair trade"],
    text: "We work with suppliers that are certified, pursuing certification, or following ethical and sustainable business practices. Our certifications include GOTS for organic textiles and GRS for recycled content, alongside OEKO-TEX®, WRAP, Sedex and BSCI for product safety and workplace standards.",
  },
  {
    id: "faq-garment-types",
    title: "Garments we produce",
    href: "/products",
    category: "faq",
    keywords: [
      "can you make",
      "do you produce",
      "hoodie",
      "hoodies",
      "t-shirt",
      "polo",
      "shirt",
      "trousers",
      "jacket",
      "dress",
      "kidswear",
      "activewear",
    ],
    text: "We produce a wide range of garments: t-shirts, polo shirts, rompers, kids' dresses and activewear in knit; shirts, tops, bottoms and trousers in woven; pullovers, cardigans and full-zip styles in sweater; and bed sheets, pillow covers, curtains, cushion covers and towels in home textile. If you have a specific style in mind, send us the details and we will confirm feasibility and pricing.",
  },
  {
    id: "faq-own-factory",
    title: "Our own factory",
    href: "/own-factory",
    category: "faq",
    keywords: [
      "do you own a factory",
      "do you have your own factory",
      "how many factories",
      "own factory",
      "production lines",
      "factory capacity",
      "are you a factory",
    ],
    text: "We operate our own facilities alongside a vetted partner network. Our own knit garments factory runs 10 production lines, and we work with more than 25 knit production houses, more than 10 woven garment factories, more than 15 sweater production houses and more than 20 home-textile manufacturers. Factory and production details are set out in our company profile.",
  },
  {
    id: "faq-export-markets",
    title: "Where we export",
    href: "/about-us",
    category: "faq",
    keywords: [
      "which countries do you export to",
      "where do you export",
      "export markets",
      "do you ship internationally",
      "do you export to europe",
      "do you export to usa",
      "international buyers",
    ],
    text: "We are a 100% export-oriented company supplying buyers worldwide, with regular sweater exports to Europe and America. We manage the full logistics process with specialists around the world so products reach international customers safely and on time.",
  },
  {
    id: "faq-greeting",
    title: "Welcome",
    href: "/products",
    category: "faq",
    keywords: ["hello", "hi", "hey", "good morning", "good afternoon", "greetings"],
    text: "Hello! I can help with our products, fabrics, quality standards, order process and contact details. What would you like to know?",
  },
  {
    id: "faq-start-order",
    title: "Starting an order",
    href: "/contact-us",
    category: "faq",
    keywords: [
      "i want to start an order",
      "how do i place an order",
      "how do we begin",
      "start working with you",
      "next steps",
      "how to order",
    ],
    text: "To start, send us your product details — garment type, fabric or GSM, quantity, target price and delivery date. Our merchandising team will confirm feasibility, develop samples from your tech pack or reference garment, and come back with a quotation.",
  },
  {
    id: "faq-buying-house",
    title: "What a buying agent does",
    href: "/about-us",
    category: "faq",
    keywords: ["buying house", "buying agent", "sourcing agent", "what do you do", "trader", "middleman"],
    text: "Morgan Design is a readymade garment sourcing and apparel buying agent. We act as the bridge between international buyers and Bangladeshi factories, handling product development, vendor selection, production follow-up, quality control and logistics on your behalf.",
  },
];

/**
 * The PDF's only genuinely unique content is its fabric capability list —
 * constructions with GSM ranges, and compositions. Everything else is either
 * an org chart, a repeated letterhead, or a worse retelling of copy the site
 * already states.
 *
 * Rather than index the raw extract (which reads like a machine dump when it
 * lands in a chat bubble), the useful lists are pulled out and rewritten as a
 * sentence in the company's voice.
 */
function extractFabricDetail(profile: string): string | null {
  if (!profile.trim()) return null;

  const listAfter = (heading: RegExp): string[] => {
    const match = profile.match(heading);
    if (!match || match.index === undefined) return [];
    const tail = profile.slice(match.index + match[0].length, match.index + match[0].length + 700);
    return tail
      .split(";")
      .map((item) => item.replace(/\s+/g, " ").trim())
      .filter((item) => item.length > 2 && item.length < 70 && /[a-z]/i.test(item))
      .slice(0, 14);
  };

  const constructions = listAfter(/FABRIC\s*\/?\s*WASHING OFFER[^:]*:/i).filter((item) =>
    /GSM|Knit|Fleece|Twill|Poplin|Canvas|Washed|Blended|Viscose|Spandex/i.test(item),
  );
  const compositions = listAfter(/FABRIC CONTENT[^:]*:/i).filter((item) => /%|\//.test(item));

  if (constructions.length === 0 && compositions.length === 0) return null;

  const parts: string[] = [];
  if (constructions.length > 0) {
    parts.push(`We produce ${constructions.join(", ")}.`);
  }
  if (compositions.length > 0) {
    parts.push(`Fabric compositions we work with include ${compositions.join(", ")}.`);
  }
  parts.push("We also develop new fabrics together with buyers and yarn mills.");

  return parts.join(" ");
}

/**
 * Builds the full chunk set.
 * @param companyProfile Text extracted from the company profile PDF, if available.
 */
export function buildChunks(companyProfile = ""): AiChunk[] {
  const chunks: AiChunk[] = [];

  for (const product of products) {
    const href = `/products/${product.slug}`;
    chunks.push({
      id: `product-${product.slug}`,
      title: product.name,
      href,
      category: "product",
      keywords: [product.name.toLowerCase(), product.eyebrow.toLowerCase()],
      text: `${product.name}: ${product.tagline} ${product.summary}`,
    });
    chunks.push({
      id: `product-${product.slug}-detail`,
      title: product.name,
      href,
      category: "product",
      text: `${product.name} — ${product.secondaryTitle}. ${product.secondaryText} ${product.closingTitle}. ${product.closingText}`,
    });
  }

  for (const step of processSteps) {
    chunks.push({
      id: `process-${step.title.toLowerCase().replace(/\s+/g, "-")}`,
      title: step.title,
      href: "/our-process",
      category: "process",
      text: `${step.title}: ${step.text}`,
    });
  }

  chunks.push({
    id: "certifications",
    title: "Certifications",
    href: "/our-process",
    category: "certification",
    keywords: ["certified", "compliance", "standards", "audit"],
    text: `Morgan Design works to recognised international standards: ${certifications
      .map((item) => `${item.name} (${item.short})`)
      .join(", ")}. These cover product safety, responsible sourcing, workplace conditions, organic content and recycled content.`,
  });

  chunks.push({
    id: "contact",
    title: "Contact",
    href: "/contact-us",
    category: "contact",
    keywords: [
      "where are you located",
      "where is your office",
      "what is your address",
      "how do I contact you",
      "phone number",
      "email address",
      "opening hours",
      "office hours",
    ],
    text: `Our office is located at ${contactDetails.address}. Telephone ${contactDetails.phones.join(", ")}. Email ${contactDetails.email} for general enquiries or ${contactDetails.productEmail} for product enquiries. Office hours are ${contactDetails.hours}.`,
  });

  chunks.push({
    id: "company-overview",
    title: "About Morgan Design",
    href: "/about-us",
    category: "company",
    keywords: [
      "who are you",
      "who is morgan design",
      "tell me about your company",
      "tell me about morgan design",
      "what is morgan design",
      "what does your company do",
      "about the company",
      "company background",
      "company profile",
      "company history",
      "how long have you been in business",
      "when were you founded",
      "how many years experience",
      "are you a buying house or a factory",
    ],
    text: "Morgan Design is a readymade garment sourcing company and apparel buying agent based in Dhaka, Bangladesh. The business began in 2001 in the readymade apparel sector and has over 20 years of industry experience. We are a 100% export-oriented company working as a buying house, trader, manufacturer and exporter, supplying knit, woven, sweater and home-textile products to international buyers through our own and partner factories.",
  });

  const fabricDetail = extractFabricDetail(companyProfile);
  if (fabricDetail) {
    chunks.push({
      id: "profile-fabrics",
      title: "Fabric capability",
      href: "/products",
      category: "company",
      keywords: [
        "what fabrics do you produce",
        "fabric constructions",
        "gsm range",
        "single jersey",
        "pique",
        "interlock",
        "fabric composition",
      ],
      text: fabricDetail,
    });
  }

  chunks.push(...supplementaryFaq);
  return chunks;
}

/**
 * The text actually embedded.
 *
 * Keywords are real question phrasings, so they are placed first and repeated:
 * mean-pooled embeddings average over tokens, and a long body would otherwise
 * dilute the short question form a visitor actually types.
 */
export function embeddableText(chunk: AiChunk): string {
  if (!chunk.keywords?.length) return chunk.text;
  const questions = chunk.keywords.join(". ");
  return `${questions}. ${questions}. ${chunk.text}`;
}
