"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { MessageCircle, RotateCcw, SendHorizontal, Sparkles, X } from "lucide-react";
import { useLang } from "@/hooks/useLang";
import {
  getChatHistory,
  sendChatMessage,
  startChat,
  type ChatLang,
  type ChatTurn,
} from "@/api/chatbot";
import "./ai-chat.css";

/* ---------- texts ---------- */

const T = {
  ru: {
    title: "AI-помощник",
    hint: "Чем я могу вам помочь?",
    hintClose: "Скрыть подсказку",
    cooldown: (s: number) => `Следующий вопрос можно отправить через ${s} сек.`,
    subtitle: "Ответы на вопросы о банке и Trastpay",
    open: "Открыть чат с AI-помощником",
    close: "Закрыть чат",
    reset: "Новый диалог",
    placeholder: "Напишите вопрос…",
    send: "Отправить",
    typing: "Помощник печатает…",
    error: "Не удалось получить ответ. Попробуйте ещё раз.",
    retry: "Повторить",
    startError: "Не удалось подключиться к помощнику.",
    disclaimer: "Ответы формирует ИИ и могут быть неточными. Уточняйте информацию в банке.",
    quick: ["Как заблокировать карту?", "Как открыть вклад?", "Как оформить кредит?"],
  },
  uz: {
    title: "AI-yordamchi",
    hint: "Sizga qanday yordam bera olaman?",
    hintClose: "Yashirish",
    cooldown: (s: number) => `Keyingi savolni ${s} soniyadan keyin yuborishingiz mumkin.`,
    subtitle: "Bank va Trastpay bo‘yicha savollarga javoblar",
    open: "AI-yordamchi bilan chatni ochish",
    close: "Chatni yopish",
    reset: "Yangi suhbat",
    placeholder: "Savolingizni yozing…",
    send: "Yuborish",
    typing: "Yordamchi yozmoqda…",
    error: "Javob olib bo‘lmadi. Qayta urinib ko‘ring.",
    retry: "Qayta urinish",
    startError: "Yordamchiga ulanib bo‘lmadi.",
    disclaimer: "Javoblarni sun’iy intellekt tayyorlaydi va ular noaniq bo‘lishi mumkin. Ma’lumotni bankda aniqlashtiring.",
    quick: ["Kartani qanday bloklash mumkin?", "Omonatni qanday ochaman?", "Kredit qanday rasmiylashtiriladi?"],
  },
  en: {
    title: "AI assistant",
    hint: "How can I help you?",
    hintClose: "Hide hint",
    cooldown: (s: number) => `You can send your next question in ${s} s.`,
    subtitle: "Answers about the bank and Trastpay",
    open: "Open chat with the AI assistant",
    close: "Close chat",
    reset: "New conversation",
    placeholder: "Type your question…",
    send: "Send",
    typing: "Assistant is typing…",
    error: "Couldn’t get a reply. Please try again.",
    retry: "Retry",
    startError: "Couldn’t connect to the assistant.",
    disclaimer: "Answers are AI-generated and may be inaccurate. Please confirm details with the bank.",
    quick: ["How do I block my card?", "How do I open a deposit?", "How do I apply for a loan?"],
  },
} satisfies Record<ChatLang, unknown>;

/* ---------- session persistence (per browser) ---------- */

const STORE_KEY = "tb_ai_chat";
const HINT_KEY = "tb_ai_chat_hint";
const HINT_MS = 5000; // the greeting tooltip hides itself after this
const PANEL_OUT_MS = 240; // keep in sync with .tb-ai-panel.is-closing in ai-chat.css
const HISTORY_KEY = "tb_ai_chat_history"; // local copy of the conversation, survives refresh
const COOLDOWN_KEY = "tb_ai_chat_next"; // timestamp when the next message may be sent
const COOLDOWN_MS = 60_000; // minimum gap between two user messages

interface CachedHistory {
  sessionId: string;
  messages: ChatTurn[];
}

function readHistory(sessionId: string): ChatTurn[] | null {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    const parsed = raw ? (JSON.parse(raw) as CachedHistory) : null;
    if (parsed?.sessionId === sessionId && Array.isArray(parsed.messages) && parsed.messages.length) {
      return parsed.messages;
    }
  } catch {
    /* storage unavailable */
  }
  return null;
}

function writeHistory(sessionId: string, messages: Msg[]) {
  try {
    const clean: ChatTurn[] = messages.map(({ role, content }) => ({ role, content }));
    localStorage.setItem(HISTORY_KEY, JSON.stringify({ sessionId, messages: clean.slice(-100) }));
  } catch {
    /* storage unavailable */
  }
}

function readCooldown(): number {
  try {
    const v = Number(localStorage.getItem(COOLDOWN_KEY));
    return Number.isFinite(v) && v > Date.now() ? v : 0;
  } catch {
    return 0;
  }
}

function writeCooldown(at: number) {
  try {
    if (at) localStorage.setItem(COOLDOWN_KEY, String(at));
    else localStorage.removeItem(COOLDOWN_KEY);
  } catch {
    /* storage unavailable */
  }
}

interface Stored {
  userId: string;
  sessionId?: string;
}

function readStored(): Stored {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    const parsed = raw ? (JSON.parse(raw) as Partial<Stored>) : null;
    if (parsed?.userId) return { userId: parsed.userId, sessionId: parsed.sessionId };
  } catch {
    /* storage unavailable */
  }
  const userId =
    "web-" +
    (typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : Math.random().toString(36).slice(2) + Date.now().toString(36));
  writeStored({ userId });
  return { userId };
}

function writeStored(s: Stored) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(s));
  } catch {
    /* storage unavailable */
  }
}

/* ---------- helpers ---------- */

/** The API suggests the same question in uz-latin, ru and uz-cyrillic; keep the ones in the UI script. */
function suggestionsFor(list: string[] | undefined, lang: ChatLang): string[] {
  if (!list?.length) return [];
  const cyr = /[а-яё]/i;
  const uzCyr = /[ўқғҳ]/i;
  const picked = list.filter((s) =>
    lang === "ru" ? cyr.test(s) && !uzCyr.test(s) : !cyr.test(s)
  );
  return Array.from(new Set(picked)).slice(0, 3);
}

/** Plain text with clickable links (no HTML injection). */
function renderText(text: string): ReactNode[] {
  return text.split(/(https?:\/\/[^\s)]+)/g).map((part, i) =>
    /^https?:\/\//.test(part) ? (
      <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="underline break-all">
        {part}
      </a>
    ) : (
      part
    )
  );
}

type Msg = ChatTurn & { failed?: boolean };

/* ---------- component ---------- */

export default function AiChat() {
  const lang = useLang();
  const t = T[lang];

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [booting, setBooting] = useState(false);
  const [bootError, setBootError] = useState(false);
  const [hint, setHint] = useState<"hidden" | "shown" | "leaving">("hidden");
  // the panel stays mounted for its closing animation
  const [panelMounted, setPanelMounted] = useState(false);
  // 60 s gap between messages; the deadline lives in localStorage so a refresh can't skip it
  const [nextAt, setNextAt] = useState(0);
  const [now, setNow] = useState(() => Date.now());
  const cooldownLeft = nextAt > now ? Math.ceil((nextAt - now) / 1000) : 0;

  useEffect(() => {
    setNextAt(readCooldown());
  }, []);

  useEffect(() => {
    if (nextAt <= Date.now()) return;
    setNow(Date.now());
    const id = window.setInterval(() => {
      const n = Date.now();
      setNow(n);
      if (n >= nextAt) window.clearInterval(id);
    }, 1000);
    return () => window.clearInterval(id);
  }, [nextAt]);

  // greeting tooltip next to the launcher, shown shortly after the site opens (once per browser session)
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(HINT_KEY) === "1";
    } catch {
      /* storage unavailable */
    }
    if (seen) return;
    const id = window.setTimeout(() => setHint("shown"), 1500);
    return () => window.clearTimeout(id);
  }, []);

  const dismissHint = useCallback(() => {
    setHint((h) => (h === "shown" ? "leaving" : h));
    try {
      sessionStorage.setItem(HINT_KEY, "1");
    } catch {
      /* storage unavailable */
    }
  }, []);

  // the tooltip hides itself after 5 s; "leaving" plays the fade-out, then unmounts
  useEffect(() => {
    if (hint === "shown") {
      const id = window.setTimeout(dismissHint, HINT_MS);
      return () => window.clearTimeout(id);
    }
    if (hint === "leaving") {
      const id = window.setTimeout(() => setHint("hidden"), 260);
      return () => window.clearTimeout(id);
    }
  }, [hint, dismissHint]);

  useEffect(() => {
    if (open) {
      dismissHint();
      setPanelMounted(true);
      return;
    }
    const id = window.setTimeout(() => setPanelMounted(false), PANEL_OUT_MS);
    return () => window.clearTimeout(id);
  }, [open, dismissHint]);

  const sessionRef = useRef<string | null>(null);
  const storedRef = useRef<Stored | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  /** Opens a new server session. With keepMessages the visible conversation stays (session expired on the server). */
  const newSession = useCallback(
    async ({ keepMessages = false } = {}) => {
      const stored = storedRef.current ?? readStored();
      storedRef.current = stored;
      const res = await startChat(stored.userId, lang);
      sessionRef.current = res.session_id;
      storedRef.current = { userId: stored.userId, sessionId: res.session_id };
      writeStored(storedRef.current);
      if (!keepMessages) {
        setMessages([{ role: "assistant", content: res.greeting }]);
        setSuggestions([]);
      }
    },
    [lang]
  );

  const boot = useCallback(async () => {
    setBootError(false);
    const stored = readStored();
    storedRef.current = stored;
    // show the locally saved conversation right away, then sync with the server
    const cached = stored.sessionId ? readHistory(stored.sessionId) : null;
    if (cached && stored.sessionId) {
      sessionRef.current = stored.sessionId;
      setMessages(cached);
    }
    setBooting(true);
    try {
      if (stored.sessionId) {
        try {
          const h = await getChatHistory(stored.sessionId);
          if (h.status !== "closed" && h.history?.length) {
            sessionRef.current = stored.sessionId;
            setMessages(h.history);
            return;
          }
        } catch {
          /* session expired or unknown on the server */
        }
      }
      // server lost the session: continue in a new one, but keep the saved conversation on screen
      await newSession({ keepMessages: !!cached });
    } catch {
      if (!cached) setBootError(true);
    } finally {
      setBooting(false);
    }
  }, [newSession]);

  // keep a local copy of the conversation so a refresh never loses it
  useEffect(() => {
    if (sessionRef.current && messages.length) writeHistory(sessionRef.current, messages);
  }, [messages]);
  // first open after page load: restore the saved conversation (local copy + server) or start one
  const bootedRef = useRef(false);
  useEffect(() => {
    if (open && !bootedRef.current) {
      bootedRef.current = true;
      void boot();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // keep the newest message in view
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, busy, open]);

  // focus the input on open, Esc closes
  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => inputRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const send = useCallback(
    async (raw: string, { retry = false } = {}) => {
      const text = raw.trim();
      const sessionId = sessionRef.current;
      if (!text || busy || !sessionId) return;
      if (!retry && readCooldown() > Date.now()) return;
      const until = Date.now() + COOLDOWN_MS;
      writeCooldown(until);
      setNextAt(until);
      setBusy(true);
      setSuggestions([]);
      setInput("");
      setMessages((m) =>
        retry
          ? m.map((x, i) => (i === m.length - 1 ? { ...x, failed: false } : x))
          : [...m, { role: "user", content: text }]
      );
      try {
        const res = await sendChatMessage(sessionId, text, lang);
        setMessages((m) => [...m, { role: "assistant", content: res.answer }]);
        setSuggestions(suggestionsFor(res.suggestions, lang));
      } catch {
        setMessages((m) => m.map((x, i) => (i === m.length - 1 ? { ...x, failed: true } : x)));
        // the message didn't go through: don't make the user wait to retry
        writeCooldown(0);
        setNextAt(0);
      } finally {
        setBusy(false);
      }
    },
    [busy, lang]
  );

  const reset = useCallback(async () => {
    if (busy) return;
    sessionRef.current = null;
    setMessages([]);
    setSuggestions([]);
    setBooting(true);
    setBootError(false);
    try {
      await newSession();
    } catch {
      setBootError(true);
    } finally {
      setBooting(false);
    }
  }, [busy, newSession]);

  const showQuick = !busy && messages.length === 1 && messages[0].role === "assistant";
  const chips = showQuick ? t.quick : suggestions;

  return (
    <div className="[html[data-menu-open]_&]:hidden">
      {/* greeting tooltip */}
      {hint !== "hidden" && !open && (
        <div
          role="status"
          className={`tb-ai-hint ${hint === "leaving" ? "is-leaving" : ""} fixed right-4 bottom-[calc(5.25rem+env(safe-area-inset-bottom,0px)+var(--tb-dock-h,0px))] z-[60] flex max-w-[calc(100vw-2rem)] items-center gap-1 rounded-2xl rounded-br-md bg-white py-1.5 pr-1.5 pl-1 text-[var(--ink)] shadow-[0_12px_32px_rgba(10,37,64,0.18)] ring-1 ring-[var(--line)] md:right-6 md:bottom-[calc(5.75rem+env(safe-area-inset-bottom,0px)+var(--tb-dock-h,0px))]`}
        >
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-[14px] font-medium transition hover:bg-[var(--primary-soft)]"
          >
            <Sparkles size={16} className="shrink-0 text-[var(--primary)]" />
            {t.hint}
          </button>
          <button
            type="button"
            onClick={dismissHint}
            aria-label={t.hintClose}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[var(--text-muted)] transition hover:bg-[var(--surface)] hover:text-[var(--ink)]"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* launcher */}
      <button
        ref={launcherRef}
        type="button"
        aria-label={open ? t.close : t.open}
        aria-expanded={open}
        aria-controls="tb-ai-chat"
        onClick={() => setOpen((v) => !v)}
        className={`tb-ai-launcher isolate fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom,0px)+var(--tb-dock-h,0px))] z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-[var(--primary)] text-white shadow-[0_10px_30px_rgba(45,104,255,0.45)] transition-colors hover:bg-[var(--primary-bright)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--primary)]/30 md:right-6 md:bottom-[calc(1.5rem+env(safe-area-inset-bottom,0px)+var(--tb-dock-h,0px))] ${
          open ? "is-open max-sm:hidden" : ""
        }`}
      >
        <span className="tb-ai-launcher__icon flex">
          {/* key remounts the icon so the swap animates */}
          <span key={open ? "x" : "chat"} className="tb-ai-icon-swap flex">
            {open ? <X size={24} /> : <MessageCircle size={26} />}
          </span>
        </span>
      </button>

      {/* panel */}
      {(open || panelMounted) && (
        <section
          id="tb-ai-chat"
          role="dialog"
          aria-label={t.title}
          aria-hidden={!open}
          className={`tb-ai-panel ${open ? "" : "is-closing"} fixed z-[61] flex flex-col overflow-hidden bg-white text-[var(--ink)] shadow-[0_24px_60px_rgba(10,37,64,0.25)] max-sm:inset-0 max-sm:pt-[env(safe-area-inset-top)] max-sm:pb-[env(safe-area-inset-bottom)] sm:right-4 sm:bottom-[calc(5.5rem+env(safe-area-inset-bottom,0px)+var(--tb-dock-h,0px))] sm:h-[min(620px,calc(100dvh-8rem-var(--tb-dock-h,0px)))] sm:w-[380px] sm:rounded-[var(--radius-panel,24px)] sm:border sm:border-[var(--line)] md:right-6 md:bottom-[calc(6rem+env(safe-area-inset-bottom,0px)+var(--tb-dock-h,0px))]`}
        >
          {/* header */}
          <header className="flex items-center gap-3 bg-[var(--navy)] px-4 py-3 text-white">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15">
              <Sparkles size={20} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[15px] font-semibold leading-tight">{t.title}</p>
              <p className="truncate text-[12px] text-white/70">{t.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={reset}
              disabled={busy || booting}
              aria-label={t.reset}
              title={t.reset}
              className="flex h-9 w-9 items-center justify-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white disabled:opacity-40"
            >
              <RotateCcw size={18} />
            </button>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                launcherRef.current?.focus();
              }}
              aria-label={t.close}
              className="flex h-9 w-9 items-center justify-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              <X size={20} />
            </button>
          </header>

          {/* messages */}
          <div
            ref={listRef}
            aria-live="polite"
            className="flex-1 space-y-3 overflow-y-auto overscroll-contain bg-[var(--page)] px-4 py-4"
          >
            {booting && messages.length === 0 && <TypingDots label={t.typing} />}

            {bootError && (
              <div className="rounded-2xl bg-white p-4 text-[14px] text-[var(--ink-soft)]">
                <p>{t.startError}</p>
                <button
                  type="button"
                  onClick={() => void boot()}
                  className="mt-2 font-semibold text-[var(--primary)] hover:underline"
                >
                  {t.retry}
                </button>
              </div>
            )}

            {messages.map((m, i) =>
              m.role === "user" ? (
                <div key={i} className="tb-ai-msg flex flex-col items-end">
                  <div className="max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-br-md bg-[var(--primary)] px-3.5 py-2.5 text-[14px] leading-snug text-white">
                    {m.content}
                  </div>
                  {m.failed && (
                    <p className="mt-1 text-right text-[12px] text-red-600">
                      {t.error}{" "}
                      <button
                        type="button"
                        onClick={() => void send(m.content, { retry: true })}
                        className="font-semibold underline"
                      >
                        {t.retry}
                      </button>
                    </p>
                  )}
                </div>
              ) : (
                <div key={i} className="tb-ai-msg flex">
                  <div className="max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-bl-md bg-white px-3.5 py-2.5 text-[14px] leading-snug text-[var(--ink-soft)] shadow-[0_1px_2px_rgba(10,37,64,0.06)]">
                    {renderText(m.content)}
                  </div>
                </div>
              )
            )}

            {busy && <TypingDots label={t.typing} />}

            {chips.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {chips.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => void send(s)}
                    disabled={cooldownLeft > 0}
                    className="rounded-full border border-[var(--primary)]/30 bg-white px-3 py-1.5 text-left text-[13px] text-[var(--primary)] transition hover:bg-[var(--primary-soft)] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-white"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void send(input);
            }}
            className="border-t border-[var(--line)] bg-white px-3 pt-3 pb-2"
          >
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value.slice(0, 1000))}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    void send(input);
                  }
                }}
                rows={1}
                placeholder={t.placeholder}
                aria-label={t.placeholder}
                disabled={booting || bootError}
                className="max-h-28 min-h-[44px] flex-1 resize-none rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5 text-[16px] leading-snug outline-none transition focus:border-[var(--primary)] focus:bg-white sm:text-[14px]"
              />
              <button
                type="submit"
                disabled={!input.trim() || busy || booting || bootError || cooldownLeft > 0}
                aria-label={cooldownLeft > 0 ? t.cooldown(cooldownLeft) : t.send}
                className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-white transition hover:bg-[var(--primary-bright)] disabled:opacity-40"
              >
                {cooldownLeft > 0 ? (
                  <span className="text-[14px] font-semibold tabular-nums">{cooldownLeft}</span>
                ) : (
                  <SendHorizontal size={20} />
                )}
              </button>
            </div>
            {cooldownLeft > 0 && !busy && (
              <p className="mt-1.5 px-1 text-[12px] leading-tight font-medium text-[var(--primary)]">
                {t.cooldown(cooldownLeft)}
              </p>
            )}
            <p className="mt-1.5 px-1 text-[11px] leading-tight text-[var(--text-muted)]">{t.disclaimer}</p>
          </form>
        </section>
      )}
    </div>
  );
}

function TypingDots({ label }: { label: string }) {
  return (
    <div className="flex" role="status" aria-label={label}>
      <div className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-[0_1px_2px_rgba(10,37,64,0.06)]">
        {[0, 150, 300].map((d) => (
          <span
            key={d}
            className="h-2 w-2 animate-bounce rounded-full bg-[var(--primary)]/60"
            style={{ animationDelay: `${d}ms` }}
          />
        ))}
      </div>
    </div>
  );
}
