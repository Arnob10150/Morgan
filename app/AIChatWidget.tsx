"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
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

function getBotReply(input: string): { text: string; action?: ChatAction } {
  const lower = input.toLowerCase();
  const match = FAQ.find((entry) => entry.keywords.some((keyword) => lower.includes(keyword)));
  if (match) return { text: match.reply, action: match.action };
  return {
    text: "Thanks for the message — for detailed requirements, please send us your project details and our team will follow up personally.",
    action: { label: "Go to Contact", href: "/contact-us" },
  };
}

export default function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const nextId = useRef(1);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([{ id: nextId.current++, role: "bot", text: GREETING }]);
    }
  }, [isOpen, messages.length]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isTyping]);

  const submitText = (rawText: string) => {
    const text = rawText.trim();
    if (!text) return;
    setMessages((current) => [...current, { id: nextId.current++, role: "user", text }]);
    setIsTyping(true);
    window.setTimeout(() => {
      const reply = getBotReply(text);
      setMessages((current) => [
        ...current,
        { id: nextId.current++, role: "bot", text: reply.text, action: reply.action },
      ]);
      setIsTyping(false);
    }, 650 + Math.random() * 500);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    playCue("tap");
    submitText(draft);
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
    window.location.href = href;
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
                <span>{message.text}</span>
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
            {isTyping && (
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
                  submitText(quick.prompt);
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
