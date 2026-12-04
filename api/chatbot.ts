/**
 * Client for the AI assistant (RAG FAQ API, https://chatbot-ai.trustbank.uz/docs).
 * Every response is wrapped as { data, error, meta, trace_id }; these helpers unwrap `data`.
 * Called straight from the browser (the API allows any origin, no auth).
 */

export const CHATBOT_URL = (
  process.env.NEXT_PUBLIC_CHATBOT_URL || "https://chatbot-ai.trustbank.uz"
).replace(/\/$/, "");

export type ChatLang = "uz" | "ru" | "en";

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export interface ChatStartResult {
  session_id: string;
  greeting: string;
}

export interface ChatSendResult {
  session_id: string;
  answer: string;
  suggestions?: string[];
  history?: ChatTurn[];
}

export interface ChatHistoryResult {
  session_id: string;
  status?: string;
  history: ChatTurn[];
}

interface Envelope<T> {
  data: T | null;
  error: unknown;
}

async function call<T>(path: string, init?: RequestInit & { timeoutMs?: number }): Promise<T> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), init?.timeoutMs ?? 60_000);
  try {
    const res = await fetch(`${CHATBOT_URL}${path}`, {
      ...init,
      signal: ctrl.signal,
      headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
    });
    const body = (await res.json().catch(() => null)) as Envelope<T> | null;
    if (!res.ok || !body || body.error || !body.data) {
      throw new Error(`chatbot ${path}: HTTP ${res.status}`);
    }
    return body.data;
  } finally {
    clearTimeout(timer);
  }
}

export function startChat(userId: string, lang: ChatLang) {
  return call<ChatStartResult>("/chat/start", {
    method: "POST",
    body: JSON.stringify({ user_id: userId, lang }),
  });
}

export function sendChatMessage(sessionId: string, message: string, lang: ChatLang) {
  return call<ChatSendResult>("/chat/send", {
    method: "POST",
    body: JSON.stringify({ session_id: sessionId, message, lang, k: 3 }),
  });
}

export function getChatHistory(sessionId: string) {
  return call<ChatHistoryResult>(`/chat/${encodeURIComponent(sessionId)}/history`, {
    timeoutMs: 15_000,
  });
}
