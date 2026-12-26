"use client";
import { ArrowUp, ChevronDown, ChevronUp, Info, MoreHorizontal, Square } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { answerFor, type CardName } from "@/lib/answers";
import { MAX_ANSWER_IN_HISTORY, MAX_HISTORY, MAX_QUESTION, MAX_QUESTIONS_PER_CONVERSATION } from "@/lib/limits";
import { profile } from "../../content/profile";
import { topics } from "../../content/questions";
import { Card } from "./cards/Cards";
import { QuestionDrawer } from "./QuestionDrawer";
import { topicIcons } from "./topicIcons";

type Exchange = { id: number; question: string; text: string; card?: CardName; thinking: boolean; error?: string };

const notices: Record<string, string> = {
  rate_limited: "You have sent several questions quickly. Please wait a minute and try again.",
  quota: "The free AI limit has been reached for now. The topic buttons still work, or write to me by e-mail.",
  unavailable: "The AI is unavailable at the moment. Please try again, or write to me by e-mail.",
};

// The small model sometimes drops the "@" when writing the address.
const fixEmail = (s: string) => s.replace(/ayush\.p1622\W{0,3}(?:at\W{1,3})?gmail\.com/gi, profile.email);

const appear = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.3, ease: "easeOut" as const } };

export function Chat() {
  const query = useSearchParams().get("query");
  const [log, setLog] = useState<Exchange[]>([]);
  const [busy, setBusy] = useState(false);
  const [text, setText] = useState("");
  const [chips, setChips] = useState(true);
  const [drawer, setDrawer] = useState(false);
  const [history, setHistory] = useState(false);
  const request = useRef<AbortController>(null);
  const logRef = useRef<Exchange[]>([]);
  const video = useRef<HTMLVideoElement>(null);
  const darkVideo = useRef<HTMLVideoElement>(null);
  const nextId = useRef(0);

  useEffect(() => {
    logRef.current = log;
  }, [log]);

  const stop = useCallback(() => {
    request.current?.abort();
    setBusy(false);
    setLog((l) => l.map((e) => ({ ...e, thinking: false })));
  }, []);

  const ask = useCallback(async (question: string) => {
    stop();
    setHistory(false);
    const id = nextId.current++;
    const update = (patch: Partial<Exchange>) => setLog((l) => l.map((e) => (e.id === id ? { ...e, ...patch } : e)));

    if (logRef.current.length >= MAX_QUESTIONS_PER_CONVERSATION) {
      setLog((l) => [...l, { id, question, thinking: false, text: "We have reached the limit for one conversation. Please reload the page to start again, or write to me by e-mail." }]);
      return;
    }
    const messages = [
      ...logRef.current.filter((e) => e.text && !e.error).flatMap((e) => [
        { role: "user", content: e.question },
        { role: "assistant", content: e.text.slice(0, MAX_ANSWER_IN_HISTORY) },
      ]),
      { role: "user", content: question.slice(0, MAX_QUESTION) },
    ].slice(1 - MAX_HISTORY);

    const controller = new AbortController();
    request.current = controller;
    setBusy(true);
    setLog((l) => [...l, { id, question, text: "", thinking: true }]);

    let text = "";
    let card: CardName | undefined;
    let error: string | undefined;
    try {
      const res = await fetch("/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages }), signal: controller.signal });
      if (!res.ok || !res.body) error = (await res.json().catch(() => null))?.error ?? "unavailable";
      else {
        const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
        let buffer = "";
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          const lines = (buffer + value).split("\n");
          buffer = lines.pop() ?? "";
          for (const line of lines.filter(Boolean)) {
            const part = JSON.parse(line) as { card?: CardName; text?: string; error?: string };
            card = part.card ?? card;
            text += part.text ?? "";
            error = part.error ?? error;
            if (part.card || part.text) update({ thinking: false, card, text });
          }
        }
      }
    } catch {
      if (controller.signal.aborted) return;
      error = "unavailable";
    }
    if (controller.signal.aborted) return;
    if (error) {
      // Without the AI, known topics still get their card and a fixed answer.
      const fixed = answerFor(question);
      update({ thinking: false, card: card ?? fixed.card, text: text || (fixed.card ? fixed.text : ""), error: fixed.card && error !== "rate_limited" ? undefined : error });
    } else update({ thinking: false });
    setBusy(false);
  }, [stop]);

  // Send the question from the URL once, then drop it so a refresh does not resend.
  useEffect(() => {
    if (!query) return;
    const t = setTimeout(() => {
      window.history.replaceState(null, "", "/chat");
      ask(query);
    });
    return () => clearTimeout(t);
  }, [query, ask]);

  useEffect(() => () => request.current?.abort(), []);

  // Only the clip for the current theme plays; the hidden one is never downloaded or decoded.
  useEffect(() => {
    const sync = () => {
      const dark = document.documentElement.classList.contains("dark");
      const move = busy && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      for (const [v, shown] of [[video.current, !dark], [darkVideo.current, dark]] as const) {
        if (move && shown) v?.play().catch(() => {});
        else v?.pause();
      }
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, [busy]);

  const current = log.at(-1);
  const small = Boolean(current?.card) && !current?.thinking;

  return (
    <div className="flex h-dvh flex-col">
      <header className="pointer-events-none fixed inset-x-0 top-0 z-20 flex justify-center bg-gradient-to-b from-white via-white/95 to-transparent pt-3 pb-8">
        <Link href="/" aria-label="Back to home" className="pointer-events-auto">
          <motion.div initial={false} animate={{ width: small ? 80 : 112, height: small ? 80 : 112 }} transition={{ duration: 0.3 }} className="relative dark:before:absolute dark:before:-inset-[12.5%] dark:before:bg-[#121212]">
            {/* One clip per theme: white backdrop with "multiply", black backdrop with "lighten", so neither shows. */}
            <video ref={video} src="/avatar/talk.mp4" poster="/avatar/still.png" muted loop playsInline preload="none" className="size-full scale-125 object-contain mix-blend-multiply dark:hidden" />
            <video ref={darkVideo} src="/avatar/talk-dark.mp4" poster="/avatar/still.png" muted loop playsInline preload="auto" className="relative hidden size-full scale-125 object-contain mix-blend-lighten dark:block" />
          </motion.div>
        </Link>
      </header>
      <button popoverTarget="credit" aria-label="About this site" className="fixed top-4 right-4 z-30 rounded-full p-2 transition hover:bg-neutral-100">
        <Info size={22} />
      </button>
      {/* A native popover: a click outside or Escape closes it. */}
      <p id="credit" popover="auto" className="fade fixed inset-auto top-16 right-4 m-0 rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-600 shadow-lg">
        Design inspired by{" "}
        <a href="https://www.aaabadcode.com" target="_blank" rel="noreferrer" className="underline underline-offset-2">aaabadcode.com</a>
      </p>

      <main tabIndex={0} aria-label="Conversation" className="flex-1 overflow-y-auto">
        <h1 className="sr-only">Chat with {profile.name}</h1>
        <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col px-4 pt-40 pb-6">
          {log.length > 1 && (
            <button onClick={() => setHistory((h) => !h)} className="mx-auto mb-4 rounded-full bg-neutral-100 px-4 py-1.5 text-sm transition hover:bg-neutral-200">
              {history ? "Hide earlier messages" : `Earlier messages (${log.length - 1})`}
            </button>
          )}
          {history && (
            <ul className="fade mb-6 space-y-3 border-b border-neutral-200 pb-6 text-sm">
              {log.slice(0, -1).map((e) => (
                <li key={e.id}>
                  <p className="ml-auto w-fit max-w-[85%] rounded-2xl bg-[#0171E3] px-4 py-2 break-words text-white">{e.question}</p>
                  <p className="mt-2 text-neutral-600">{fixEmail(e.text)}</p>
                </li>
              ))}
            </ul>
          )}
          {!current ? (
            <motion.div initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }} className="my-auto text-center">
              {["Ask me anything", "Choose a topic below or type your question."].map((line, i) => (
                <motion.p key={line} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] } } }} className={i ? "mt-2 text-neutral-500" : "text-2xl font-semibold"}>
                  {line}
                </motion.p>
              ))}
            </motion.div>
          ) : (
            <motion.div key={current.id} {...appear} aria-live="polite">
              <p className="mx-auto w-fit max-w-[85%] rounded-2xl bg-[#0171E3] px-4 py-2 break-words text-white">{current.question}</p>
              {current.thinking ? (
                <p aria-label="Typing" className="mt-6 flex justify-center gap-1.5">
                  {[0, 1, 2].map((i) => <span key={i} className="size-2 animate-pulse rounded-full bg-neutral-400" style={{ animationDelay: `${i * 200}ms` }} />)}
                </p>
              ) : (
                <div className="mt-6 space-y-5">
                  {current.card && <Card key={current.id} name={current.card} />}
                  {current.text && <p className="leading-relaxed break-words whitespace-pre-line">{fixEmail(current.text)}</p>}
                  {current.error && (
                    <div role="alert" className="rounded-2xl bg-neutral-100 p-4 text-sm">
                      <p>{notices[current.error] ?? notices.unavailable}</p>
                      <button onClick={() => { setLog((l) => l.slice(0, -1)); logRef.current = logRef.current.slice(0, -1); ask(current.question); }} className="mt-3 rounded-full bg-black px-4 py-2 text-white transition hover:bg-neutral-800 active:scale-95">
                        Retry
                      </button>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </div>
      </main>

      <motion.footer {...appear} className="mx-auto w-full max-w-3xl px-4 pb-4">
        <button onClick={() => setChips((c) => !c)} className="mx-auto mb-2 flex items-center gap-1 text-sm text-neutral-500 hover:text-black">
          {chips ? <ChevronDown size={14} /> : <ChevronUp size={14} />} {chips ? "Hide" : "Show"} quick questions
        </button>
        {chips && (
          <div className="mb-3 flex flex-wrap justify-center gap-2">
            {topics.map(({ key, color, question }) => {
              const Icon = topicIcons[key];
              return (
                <button key={key} onClick={() => ask(question)} className="flex shrink-0 items-center gap-1.5 rounded-xl border border-neutral-200 px-3 py-2 text-sm transition hover:bg-neutral-100 active:scale-95">
                  <Icon size={16} color={color} /> {key}
                </button>
              );
            })}
            <span className="group relative shrink-0">
              <button onClick={() => setDrawer(true)} aria-label="More questions" className="rounded-xl border border-neutral-200 px-3 py-2 transition hover:bg-neutral-100 active:scale-95">
                <MoreHorizontal size={20} />
              </button>
              <span aria-hidden className="pointer-events-none absolute -top-8 right-0 hidden w-max items-center gap-1 rounded-lg bg-black px-2 py-1 text-xs text-white group-hover:flex">
                More <motion.span animate={{ y: [0, 3, 0] }} transition={{ duration: 1.5, repeat: Infinity }}><ChevronDown size={12} /></motion.span>
              </span>
            </span>
          </div>
        )}
        <form onSubmit={(e) => { e.preventDefault(); if (!busy && text.trim()) { ask(text.trim()); setText(""); } }} className="flex items-center rounded-full border border-neutral-200 bg-neutral-50 py-2 pr-2 pl-5 transition focus-within:border-neutral-400 hover:border-neutral-300">
          <input value={text} onChange={(e) => setText(e.target.value)} maxLength={1000} aria-label="Ask me anything" placeholder="Ask me anything…" className="min-w-0 flex-1 bg-transparent text-base outline-none" />
          {busy ? (
            <button type="button" onClick={stop} aria-label="Stop" className="rounded-full bg-[#0171E3] p-2.5 text-white active:scale-95"><Square size={18} fill="currentColor" /></button>
          ) : (
            <button type="submit" disabled={!text.trim()} aria-label="Send" className="rounded-full bg-[#0171E3] p-2.5 text-white transition hover:bg-blue-600 active:scale-95 disabled:opacity-60"><ArrowUp size={18} /></button>
          )}
        </form>
      </motion.footer>
      <QuestionDrawer open={drawer} onOpenChange={setDrawer} onAsk={ask} />
    </div>
  );
}
