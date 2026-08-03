"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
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
  { label: "Quality & Certs", prompt: "Tell me about your quality standards" },
  { label: "Get a Quote", prompt: "How do I get a quote?" },
  { label: "Contact & Location", prompt: "Where are you located and how can I contact you?" },
];

const FAQ: FAQEntry[] = [
  {
    keywords: ["service", "sourcing", "develop", "offer"],
    reply:
      "We offer apparel sourcing, product development, manufacturing, quality control, and global logistics.",
    action: { label: "View Services", href: "#services" },
  },
  {
    keywords: ["product", "denim", "knitwear", "textile", "fabric"],
    reply:
      "Our product lines include Woven & Denim, Knitwear Collections, and Textile Materials.",
    action: { label: "View Products", href: "#products" },
  },
  {
    keywords: ["quality", "aql", "inspection", "certif", "iso", "wrap", "sedex"],
    reply:
      "We run rigorous inline and final inspections to AQL standards, backed by ISO 9001, WRAP Gold, and Sedex membership.",
    action: { label: "See Why Brands Choose Us", href: "#why-us" },
  },
  {
    keywords: ["contact", "email", "phone", "call", "reach", "talk"],
    reply: "You can reach us at info@morgandesignbd.com or +880 2 1234 5678, or use the contact form.",
    action: { label: "Go to Contact Form", href: "#contact" },
  },
  {
    keywords: ["address", "location", "office", "where"],
    reply: "Our corporate office is at Morgan Tower, Gulshan Avenue, Dhaka 1212, Bangladesh.",
    action: { label: "Go to Contact", href: "#contact" },
  },
  {
    keywords: ["price", "quote", "cost", "moq", "budget"],
    reply:
      "Pricing depends on your product specs and order volume — the fastest way to get a quote is through the contact form with your project details.",
    action: { label: "Open Contact Form", href: "#contact" },
  },
  {
    keywords: ["logistic", "shipping", "delivery", "freight", "supply chain"],
    reply: "We manage end-to-end freight forwarding and supply chain logistics to distribution centers worldwide.",
    action: { label: "View Services", href: "#services" },
  },
  {
    keywords: ["gallery", "factory", "operation", "photo"],
    reply: "Take a look inside our production floor and quality inspections.",
    action: { label: "View Gallery", href: "#gallery" },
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
    text: "Thanks for the message — for detailed requirements, please fill out the contact form and our team will follow up personally.",
    action: { label: "Go to Contact Form", href: "#contact" },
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

  const goToSection = (href: string) => {
    playCue("tap");
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 78, behavior: "smooth" });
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
                    onClick={() => goToSection(message.action!.href)}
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
