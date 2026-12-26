"use client";
import { X } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";

export function Dialog({ label, onClose, children, wide }: { label: string; onClose: () => void; children: React.ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => e.target === ref.current && onClose()}
      className={`pop m-auto max-h-[90dvh] w-[92vw] overflow-y-auto rounded-3xl bg-white p-0 text-[#262626] shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-sm ${wide ? "max-w-5xl" : "max-w-lg"}`}
    >
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="relative p-6 md:p-10">
        <button onClick={onClose} aria-label="Close" className="absolute top-4 right-4 rounded-full bg-neutral-100 p-2 hover:bg-neutral-200">
          <X size={18} />
        </button>
        {children}
      </motion.div>
    </dialog>
  );
}
