/**
 * Persists the conversation for the browser session so the panel survives a
 * reload or a page navigation. Deliberately sessionStorage, not localStorage:
 * the site has no accounts and nothing here should outlive the visit.
 */

const STORAGE_KEY = "morgan-ai-conversation";
const MAX_STORED = 40;

export type StoredMessage = {
  id: number;
  role: "bot" | "user";
  text: string;
  action?: { label: string; href: string };
  sources?: { title: string; href: string }[];
};

export function loadConversation(): StoredMessage[] {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredMessage[]) : [];
  } catch {
    return []; // Storage can be unavailable in private mode; not worth surfacing.
  }
}

export function saveConversation(messages: StoredMessage[]): void {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-MAX_STORED)));
  } catch {
    // Quota or private mode — the in-memory conversation still works.
  }
}

export function clearConversation(): void {
  try {
    window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing to do.
  }
}
