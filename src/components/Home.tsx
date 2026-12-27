"use client";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { profile } from "../../content/profile";
import { topics } from "../../content/questions";
import { Credit } from "./Credit";
import { FluidCursor } from "./FluidCursor";
import { topicIcons } from "./topicIcons";

export function Home() {
  const router = useRouter();
  const [text, setText] = useState("");
  const ask = (q: string) => router.push(`/chat?query=${encodeURIComponent(q)}`);
  const enter = (y: number, delay: number) => ({
    initial: { opacity: 0, y }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: "easeOut" as const },
  });

  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-4 py-6">
      <FluidCursor />
      <Credit />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 hidden justify-center overflow-hidden sm:flex">
        <span className="-mb-[0.28em] bg-gradient-to-b from-neutral-500/10 to-neutral-500/0 bg-clip-text text-[12rem] leading-none font-bold text-transparent select-none lg:text-[20rem]">
          {profile.firstName}
        </span>
      </div>

      <motion.header {...enter(-60, 0)} className="flex flex-col items-center text-center">
        <div aria-hidden className="mb-3 grid size-12 place-items-center rounded-2xl bg-white text-lg font-black shadow-[0_6px_24px_rgba(0,0,0,0.12)]">
          AP
        </div>
        <p className="text-xl font-semibold sm:text-2xl">Hey, I&apos;m {profile.name} 👋</p>
        <h1 className="mt-1 text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">{profile.headline}</h1>
      </motion.header>

      {/* The box fits the face itself: still.png has 6% blank above it and 25% below, which made the gaps uneven. */}
      <div className="relative my-[clamp(1rem,3.5dvh,2.5rem)] size-[min(15.5rem,28dvh)] shrink-0">
        <Image src="/avatar/still.png" alt={`Memoji of ${profile.name}`} width={480} height={480} priority className="absolute top-[-8.7%] left-[-22%] size-[144%] max-w-none" />
      </div>

      <motion.div {...enter(80, 0.2)} className="flex w-full flex-col items-center">
        <form onSubmit={(e) => { e.preventDefault(); if (text.trim()) ask(text.trim()); }} className="flex w-full max-w-lg items-center rounded-full border border-neutral-200 bg-white/60 py-2.5 pr-2.5 pl-6 backdrop-blur-lg transition focus-within:border-neutral-400 hover:border-neutral-300">
          <input value={text} onChange={(e) => setText(e.target.value)} maxLength={1000} aria-label="Ask me anything" placeholder="Ask me anything…" className="min-w-0 flex-1 bg-transparent text-base outline-none" />
          <button type="submit" disabled={!text.trim()} aria-label="Send" className="rounded-full bg-[#0171E3] p-2.5 text-white transition hover:bg-blue-600 active:scale-95 disabled:opacity-60">
            <ArrowRight size={20} />
          </button>
        </form>
        <nav className="mt-4 grid w-full max-w-2xl grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-3">
          {topics.map(({ key, color, question }) => {
            const Icon = topicIcons[key];
            return (
              <button key={key} onClick={() => ask(question)} className="flex flex-col py-3 items-center justify-center gap-1 rounded-2xl border border-neutral-200 bg-white/30 backdrop-blur-lg transition hover:bg-neutral-100/70 active:scale-95 sm:py-4">
                <Icon size={20} color={color} />
                <span className="text-xs font-medium text-neutral-700 sm:text-sm">{key}</span>
              </button>
            );
          })}
        </nav>
      </motion.div>
    </main>
  );
}
