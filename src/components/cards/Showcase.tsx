"use client";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { Dialog } from "../Dialog";

export type ShowcaseItem = { key: string; category: string; name: string; color: string; cover: string; label: string; detail: React.ReactNode };

/** A row of tall coloured cards that open a dialog. Used by Projects and Certifications. */
export function Showcase({ title, noun, items }: { title: string; noun: string; items: ShowcaseItem[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<ShowcaseItem | null>(null);
  const scroll = (dir: number) => track.current?.scrollBy({ left: dir * 240, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });

  return (
    <section>
      <h2 className="text-2xl font-bold md:text-4xl">{title}</h2>
      <div ref={track} className="no-scrollbar mt-4 flex gap-4 overflow-x-auto pb-2">
        {items.map((item, i) => (
          <motion.button key={item.key} onClick={() => setOpen(item)} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 * i }}
            className="group relative flex h-80 w-56 shrink-0 flex-col items-stretch justify-start overflow-hidden rounded-3xl text-left text-white" style={{ background: item.color }}>
            <div className="absolute inset-x-4 top-32 -right-24 -bottom-4">
              <Image src={item.cover} alt="" fill sizes="320px" className="rounded-xl object-cover object-left-top shadow-2xl transition duration-300 group-hover:scale-110" />
            </div>
            <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/60 to-transparent" />
            <div className="relative p-6">
              <p className="text-xs font-medium opacity-80">{item.category}</p>
              <p className="mt-1 text-2xl font-semibold">{item.name}</p>
            </div>
          </motion.button>
        ))}
      </div>
      <div className="mt-2 flex justify-end gap-2">
        <button onClick={() => scroll(-1)} aria-label={`Previous ${noun}`} className="rounded-full bg-neutral-100 p-2.5 transition hover:bg-neutral-200 active:scale-95"><ArrowLeft size={18} /></button>
        <button onClick={() => scroll(1)} aria-label={`Next ${noun}`} className="rounded-full bg-neutral-100 p-2.5 transition hover:bg-neutral-200 active:scale-95"><ArrowRight size={18} /></button>
      </div>
      {open && (
        <Dialog wide label={open.label} onClose={() => setOpen(null)}>
          {open.detail}
        </Dialog>
      )}
    </section>
  );
}
