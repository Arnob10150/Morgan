"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { answer as semanticAnswer, warmUp } from "../lib/ai/engine";
import { loadConversation, saveConversation } from "../lib/ai/session";
import { detectCapabilities } from "../lib/ai/capabilities";
import { contactDetails } from "./content";
import { playCue } from "./soundCue";

type ChatRole = "bot" | "user";

type ChatAction = {
  label: string;
  href: string;
};

type ChatMessage = {
  id: number;
  role: ChatRole;
  text: string;
  action?: ChatAction;
  /** Pages the answer was drawn from, shown as small links. */
  sources?: { title: string; href: string }[];
};

type FAQEntry = {
  keywords: string[];
  reply: string;
  action?: ChatAction;
};

const GREETING =
  "Hello! I'm the Morgan Design BD guide. Tap a topic below or ask me anything about our services, products, quality, or how to reach us.";

const QUICK_PROMPTS: { label: string; prompt: string }[] = [
  { label: "Our Services", prompt: "What services do you offer?" },
  { label: "Our Products", prompt: "Show me your products" },
  { label: "Our Process", prompt: "How do you work?" },
  { label: "Quality & Certs", prompt: "Tell me about your quality standards" },
  { label: "Get a Quote", prompt: "How do I get a quote?" },
  { label: "Contact & Location", prompt: "Where are you located and how can I contact you?" },
];

const FAQ: FAQEntry[] = [
  {
    keywords: ["service", "sourcing", "develop", "offer", "what do you do"],
    reply:
      "We handle product sourcing, product development, manufacturing and logistic support for international fashion and textile businesses.",
    action: { label: "About Morgan Design", href: "/about-us" },
  },
  {
    keywords: ["knit", "knitwear"],
    reply:
      "We run our own knit factory with 10 production lines and work with more than 25 knit production houses.",
    action: { label: "View Knit", href: "/products/knit" },
  },
  {
    keywords: ["woven", "denim", "shirt"],
    reply:
      "Our woven range covers plain, twill and satin weaves through a network of more than 10 woven garment factories.",
    action: { label: "View Woven", href: "/products/woven" },
  },
  {
    keywords: ["sweater", "winter", "cardigan"],
    reply:
      "We export children's, men's and women's sweaters through our own and associated factories, working with more than 15 production houses.",
    action: { label: "View Sweater", href: "/products/sweater" },
  },
  {
    keywords: ["home textile", "bed", "towel", "curtain", "cushion"],
    reply:
      "Our home-textile range covers bed sheets, pillow covers, curtains, cushion covers, terry towels and table linen.",
    action: { label: "View Home Textile", href: "/products/home-textile" },
  },
  {
    keywords: ["product", "textile", "fabric", "catalogue", "range"],
    reply:
      "We supply four product lines: Knit, Woven, Sweater and Home Textile.",
    action: { label: "View All Products", href: "/products" },
  },
  {
    keywords: ["quality", "aql", "inspection", "certif", "oeko", "wrap", "sedex", "bsci", "gots", "compliance"],
    reply:
      "Quality teams guide development through pre-production, run at least two in-line audits and complete a final inspection before delivery. Our work is supported by OEKO-TEX®, WRAP, Sedex, BSCI, GOTS and GRS standards.",
    action: { label: "See Our Process", href: "/our-process" },
  },
  {
    keywords: ["process", "step", "how do you work", "workflow", "stage"],
    reply:
      "Seven connected stages: product development, merchandising, vendor selection, production management, quality assurance, compliance and logistic support.",
    action: { label: "See Our Process", href: "/our-process" },
  },
  {
    keywords: ["factory", "own factory", "production line", "capacity"],
    reply:
      "Beyond our own facilities we work with a vetted network of partner factories across Bangladesh.",
    action: { label: "Our Own Factory", href: "/own-factory" },
  },
  {
    keywords: ["contact", "email", "phone", "call", "reach", "talk"],
    reply: `You can reach us at ${contactDetails.email} or ${contactDetails.phones[0]}. Our team works ${contactDetails.hours}.`,
    action: { label: "Go to Contact", href: "/contact-us" },
  },
  {
    keywords: ["address", "location", "office", "where"],
    reply: `Our Bangladesh office is at ${contactDetails.address}.`,
    action: { label: "Go to Contact", href: "/contact-us" },
  },
  {
    keywords: ["price", "quote", "cost", "moq", "budget", "order"],
    reply:
      "Pricing depends on your product specification and order volume — send us your details and our team will come back with a quote.",
    action: { label: "Get a Quote", href: "/contact-us" },
  },
  {
    keywords: ["logistic", "shipping", "delivery", "freight", "supply chain"],
    reply:
      "We coordinate the complete logistics process with specialists worldwide, using accurate documentation and current customs knowledge.",
    action: { label: "See Our Process", href: "/our-process" },
  },
  {
    keywords: ["hello", "hi", "hey"],
    reply: GREETING,
  },
];

const FALLBACK_REPLY = {
  text: "Thanks for the message — for detailed requirements, please send us your project details and our team will follow up personally.",
  action: { label: "Go to Contact", href: "/contact-us" },
};

function getKeywordReply(input: string): { text: string; action?: ChatAction } | null {
  const lower = input.toLowerCase();
  const match = FAQ.find((entry) => entry.keywords.some((keyword) => lower.includes(keyword)));
  if (match) return { text: match.reply, action: match.action };
  return null;
}

async function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T | null> {
  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<null>((resolve) => {
    timeoutId = setTimeout(() => resolve(null), timeoutMs);
  });

  try {
    return await Promise.race([promise, timeout]);
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
  }
}

export default function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  /** Download progress for the first-load model fetch, or null when idle. */
  const [loadPercent, setLoadPercent] = useState<number | null>(null);
  const nextId = useRef(1);
  const listRef = useRef<HTMLDivElement>(null);
  /** Subject of the last confident answer, so follow-ups have context. */
  const lastTopic = useRef<string | undefined>(undefined);
  /** Prevents the greeting overwriting a restored conversation. */
  const restored = useRef(false);
  const router = useRouter();

  // Restore any conversation from earlier in this browser session.
  useEffect(() => {
    const stored = loadConversation();
    if (stored.length > 0) {
      setMessages(stored);
      nextId.current = Math.max(...stored.map((message) => message.id)) + 1;
      restored.current = true;
    }
  }, []);

  useEffect(() => {
    if (isOpen && messages.length === 0 && !restored.current) {
      setMessages([{ id: nextId.current++, role: "bot", text: GREETING }]);
    }
  }, [isOpen, messages.length]);

  useEffect(() => {
    if (messages.length > 0) saveConversation(messages);
  }, [messages]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isTyping]);

  const submitText = useCallback(
    async (rawText: string) => {
      const text = rawText.trim();
      if (!text) return;

      setMessages((current) => [...current, { id: nextId.current++, role: "user", text }]);
      setIsTyping(true);

      const keywordReply = getKeywordReply(text);
      if (keywordReply) {
        setMessages((current) => [
          ...current,
          { id: nextId.current++, role: "bot", text: keywordReply.text, action: keywordReply.action },
        ]);
        setIsTyping(false);
        return;
      }

      const capabilities = detectCapabilities();
      if (capabilities.supported) {
        warmUp((update) => {
          if (typeof update.progress === "number" && update.progress < 100) {
            setLoadPercent(Math.round(update.progress));
          } else if (update.status === "ready" || update.progress === 100) {
            setLoadPercent(null);
          }
        });
      }

      // A model CDN can be slow or blocked by a browser, firewall, or hosting
      // network. Never leave the visitor waiting on that external dependency.
      const semantic = capabilities.supported
        ? await withTimeout(semanticAnswer(text, lastTopic.current), 10_000)
        : null;

      if (semantic) {
        if (semantic.confident) lastTopic.current = semantic.sources[0]?.title;
        setMessages((current) => [
          ...current,
          {
            id: nextId.current++,
            role: "bot",
            text: semantic.text,
            action: semantic.action,
            sources: semantic.sources,
          },
        ]);
      } else {
        // No model, or it failed to load — the contact fallback still works.
        setMessages((current) => [
          ...current,
          { id: nextId.current++, role: "bot", text: FALLBACK_REPLY.text, action: FALLBACK_REPLY.action },
        ]);
      }

      setLoadPercent(null);
      setIsTyping(false);
    },
    [],
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    playCue("tap");
    void submitText(draft);
    setDraft("");
  };

  const followAction = (href: string) => {
    playCue("tap");
    // In-page anchors scroll; everything else is a real route on this site.
    if (href.startsWith("#")) {
      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 78, behavior: "smooth" });
      return;
    }
    // Client-side navigation keeps the conversation alive across pages.
    router.push(href);
  };

  return (
    <>
      <button
        type="button"
        className={`ai-chat-launcher${isOpen ? " is-open" : ""}`}
        onClick={() => {
          playCue(isOpen ? "tap" : "open");
          setIsOpen((current) => !current);
        }}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close AI assistant" : "Open AI assistant"}
      >
        <i className={`bi ${isOpen ? "bi-x-lg" : "bi-robot"}`} aria-hidden="true" />
        {!isOpen && <span className="ai-chat-launcher-pulse" aria-hidden="true" />}
      </button>

      {isOpen && (
        <div className="ai-chat-panel" role="dialog" aria-label="Morgan Design BD AI Assistant">
          <div className="ai-chat-header">
            <div className="ai-chat-header-info">
              <span className="ai-chat-avatar">
                <i className="bi bi-robot" aria-hidden="true" />
              </span>
              <div>
                <h6>Morgan AI Guide</h6>
                <span>Usually replies instantly</span>
              </div>
            </div>
            <button
              type="button"
              className="ai-chat-close"
              onClick={() => {
                playCue("tap");
                setIsOpen(false);
              }}
              aria-label="Close chat"
            >
              <i className="bi bi-x-lg" aria-hidden="true" />
            </button>
          </div>

          <div className="ai-chat-messages" ref={listRef}>
            {messages.map((message) => (
              <div className={`ai-chat-bubble ai-chat-bubble-${message.role}`} key={message.id}>
                <span className="ai-chat-text">{message.text}</span>
                {message.sources && message.sources.length > 0 && (
                  <span className="ai-chat-sources">
                    <span>From:</span>
                    {message.sources.map((source) => (
                      <button
                        type="button"
                        key={`${message.id}-${source.href}-${source.title}`}
                        onClick={() => followAction(source.href)}
                      >
                        {source.title}
                      </button>
                    ))}
                  </span>
                )}
                {message.action && (
                  <button
                    type="button"
                    className="ai-chat-action"
                    onClick={() => followAction(message.action!.href)}
                  >
                    {message.action.label}
                    <i className="bi bi-arrow-right" aria-hidden="true" />
                  </button>
                )}
              </div>
            ))}
            {isTyping && loadPercent !== null && (
              <div className="ai-chat-bubble ai-chat-bubble-bot ai-chat-loading" role="status">
                <span>Getting ready… {loadPercent}%</span>
                <span className="ai-chat-loading-bar" aria-hidden="true">
                  <i style={{ width: `${loadPercent}%` }} />
                </span>
                <span className="ai-chat-loading-note">First answer only — this is saved for next time.</span>
              </div>
            )}
            {isTyping && loadPercent === null && (
              <div className="ai-chat-bubble ai-chat-bubble-bot ai-chat-bubble-typing" aria-label="Assistant is typing">
                <span />
                <span />
                <span />
              </div>
            )}
          </div>

          <div className="ai-chat-prompts" aria-label="Suggested questions">
            {QUICK_PROMPTS.map((quick) => (
              <button
                type="button"
                className="ai-chat-prompt"
                key={quick.label}
                onClick={() => {
                  playCue("tap");
                  void submitText(quick.prompt);
                }}
                disabled={isTyping}
              >
                {quick.label}
              </button>
            ))}
          </div>

          <form className="ai-chat-input" onSubmit={handleSubmit}>
            <input
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Ask about services, quotes…"
              aria-label="Message the AI assistant"
            />
            <button type="submit" aria-label="Send message" disabled={!draft.trim()}>
              <i className="bi bi-send-fill" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
