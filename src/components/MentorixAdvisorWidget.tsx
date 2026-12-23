"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import {
  answerFromMentorixKnowledge,
  DEFAULT_QUICK_PROMPTS,
  type AdvisorAction,
  type AdvisorResponse,
} from "@/lib/advisor-engine";
import { siteConfig } from "@/data/site";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  actions?: AdvisorAction[];
  suggestedPrompts?: string[];
  leadReferenceId?: string;
  source?: AdvisorResponse["source"];
}

function renderFormattedLine(line: string): ReactNode[] {
  const parts = line.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

function FormattedReplyText({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <div className="space-y-1.5 text-[13.5px] leading-relaxed">
      {lines.map((line, i) =>
        line.trim() === "" ? (
          <div key={i} className="h-1" />
        ) : (
          <p key={i}>{renderFormattedLine(line)}</p>
        )
      )}
    </div>
  );
}

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome-0",
  role: "assistant",
  text:
    "Hi! Welcome to Mentorix Institute in Al Karama, Dubai — I'm **Sara**. So I can help you properly, may I start with your **first name**, whether you're currently in the **UAE**, and what you're hoping to achieve or learn today?",
  suggestedPrompts: [...DEFAULT_QUICK_PROMPTS],
  source: "guided-advisor",
};

export function MentorixAdvisorWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const prefersReduced = useReducedMotion();
  const scrollFeedRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const feed = scrollFeedRef.current;
    if (feed) {
      feed.scrollTop = feed.scrollHeight;
    }
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const t = setTimeout(() => inputRef.current?.focus(), 140);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        triggerBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  async function sendMessage(rawText: string) {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const historyBeforeCurrent = messages
      .filter((m) => m.id !== "welcome-0")
      .slice(-10)
      .map((m) => ({
        role: m.role,
        text: m.leadReferenceId
          ? `${m.text} [Ref: ${m.leadReferenceId}]`
          : m.text,
      }));

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: historyBeforeCurrent,
        }),
      });

      const data: Partial<AdvisorResponse> = res.ok
        ? ((await res.json()) as AdvisorResponse)
        : answerFromMentorixKnowledge(trimmed, historyBeforeCurrent);

      const fallback = answerFromMentorixKnowledge(trimmed, historyBeforeCurrent);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: data.reply || fallback.reply,
          actions: data.actions ?? fallback.actions,
          suggestedPrompts: data.suggestedPrompts,
          leadReferenceId: data.leadReferenceId,
          source: data.source ?? "guided-advisor",
        },
      ]);
    } catch {
      const fallback = answerFromMentorixKnowledge(trimmed, historyBeforeCurrent);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: fallback.reply,
          actions: fallback.actions,
          suggestedPrompts: fallback.suggestedPrompts,
          source: "guided-advisor",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void sendMessage(input);
  }

  function handleReset() {
    setMessages([INITIAL_MESSAGE]);
    inputRef.current?.focus();
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-5 sm:right-5">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            id="mentorix-ai-advisor-panel"
            role="dialog"
            aria-label="Sara — Mentorix Academic & Career Advisor Chat"
            initial={
              prefersReduced ? false : { opacity: 0, y: 16, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReduced ? undefined : { opacity: 0, y: 12, scale: 0.96 }
            }
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="flex w-[calc(100vw-24px)] max-w-[395px] flex-col overflow-hidden rounded-3xl border border-[var(--t-border)] bg-[var(--t-card)] text-[var(--t-ink)] shadow-2xl"
            style={{ maxHeight: "min(540px, calc(100svh - 150px))" }}
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between gap-3 bg-[var(--t-dark-band)] px-4 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--t-accent)] text-[var(--t-accent-fg)]">
                  <Bot className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold leading-tight">
                    Sara · Mentorix Advisor
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[var(--t-dark-band-eyebrow)]">
                    <span
                      aria-hidden="true"
                      className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400"
                    />
                    Al Karama, Dubai · Academic &amp; Career Desk
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Start new conversation"
                  title="Start new conversation"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-white/75 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    triggerBtnRef.current?.focus();
                  }}
                  aria-label="Close Mentorix Advisor chat"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Scrollable Messages Stream */}
            <div
              ref={scrollFeedRef}
              data-lenis-prevent
              aria-live="polite"
              className="min-h-0 flex-1 space-y-3.5 overflow-y-auto bg-[var(--t-page-bg)] p-4"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 shadow-xs ${
                      msg.role === "user"
                        ? "rounded-br-sm bg-[var(--t-dark-band)] text-white"
                        : "rounded-bl-sm border border-[var(--t-border)] bg-[var(--t-card)] text-[var(--t-ink)]"
                    }`}
                  >
                    <FormattedReplyText text={msg.text} />

                    {msg.leadReferenceId && (
                      <div className="mt-2.5 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1.5 text-[11.5px] font-semibold text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Enquiry Logged · Ref {msg.leadReferenceId}</span>
                      </div>
                    )}

                    {msg.actions && msg.actions.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[var(--t-border)]/70 pt-2.5">
                        {msg.actions.map((action) =>
                          action.external ? (
                            <a
                              key={action.label}
                              href={action.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-full bg-[var(--t-accent)] px-2.5 py-1 text-[11px] font-semibold text-[var(--t-accent-fg)] transition-colors hover:bg-[var(--t-accent-hover)]"
                            >
                              {action.label}
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </a>
                          ) : (
                            <Link
                              key={action.label}
                              href={action.href}
                              onClick={() => setIsOpen(false)}
                              className="inline-flex items-center gap-1 rounded-full border border-[var(--t-border)] bg-[var(--t-surface-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--t-ink)] transition-colors hover:border-[var(--t-accent)] hover:text-[var(--t-accent-text)]"
                            >
                              {action.label}
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </Link>
                          )
                        )}
                      </div>
                    )}
                  </div>

                  {msg.role === "assistant" &&
                    msg.suggestedPrompts &&
                    msg.suggestedPrompts.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {msg.suggestedPrompts.map((prompt) => (
                          <button
                            key={prompt}
                            type="button"
                            onClick={() => void sendMessage(prompt)}
                            className="cursor-pointer rounded-full border border-[var(--t-border)] bg-[var(--t-card)] px-2.5 py-1 text-[11px] font-medium text-[var(--t-accent-text)] transition-colors hover:border-[var(--t-accent)] hover:bg-[var(--t-surface-soft)]"
                          >
                            {prompt}
                          </button>
                        ))}
                      </div>
                    )}
                </div>
              ))}

              {isLoading && (
                <div className="flex items-start">
                  <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-[var(--t-border)] bg-[var(--t-card)] px-3.5 py-2.5 text-xs text-[var(--t-muted)]">
                    <Sparkles
                      className="h-3.5 w-3.5 animate-pulse text-[var(--t-accent-text)]"
                      aria-hidden="true"
                    />
                    Sara is typing...
                  </div>
                </div>
              )}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="flex shrink-0 items-center gap-2 border-t border-[var(--t-border)] bg-[var(--t-card)] p-2.5"
            >
              <label htmlFor="mentorix-chat-input" className="sr-only">
                Message Sara about courses, timings, admissions, or enquiry
              </label>
              <input
                ref={inputRef}
                id="mentorix-chat-input"
                type="text"
                value={input}
                maxLength={500}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your reply or question..."
                className="min-h-[42px] flex-1 rounded-full border border-[var(--t-border)] bg-[var(--t-surface-soft)] px-4 text-sm text-[var(--t-ink)] placeholder:text-[var(--t-muted)]/75 focus:border-[var(--t-accent)] focus:outline-none"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Send message"
                className="inline-flex h-[42px] w-[42px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--t-accent)] text-[var(--t-accent-fg)] transition-colors hover:bg-[var(--t-accent-hover)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Unified Compact Dock: Ask AI Advisor + Quick WhatsApp Button */}
      <div className="flex items-center gap-1.5 rounded-full border border-white/20 bg-[var(--t-dark-band)] p-1.5 text-white shadow-xl backdrop-blur-md">
        <button
          ref={triggerBtnRef}
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mentorix-ai-advisor-panel"
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-[var(--t-accent)] px-3.5 py-2 text-xs font-bold text-[var(--t-accent-fg)] transition-colors hover:bg-[var(--t-accent-hover)] sm:text-sm"
        >
          <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{isOpen ? "Hide Advisor" : "Chat with Advisor"}</span>
        </button>

        <a
          href={siteConfig.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Mentorix Institute on WhatsApp"
          title="Chat on WhatsApp"
          className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white transition-transform hover:scale-105"
        >
          <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
