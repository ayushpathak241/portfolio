"use client";
import { ChevronRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { Drawer } from "vaul";
import { drawerGroups, highlighted } from "../../content/questions";

export function QuestionDrawer({ open, onOpenChange, onAsk }: { open: boolean; onOpenChange: (o: boolean) => void; onAsk: (q: string) => void }) {
  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-40 bg-black/50" />
        <Drawer.Content aria-describedby={undefined} className="fixed inset-x-0 bottom-0 z-50 flex h-[80dvh] flex-col rounded-t-3xl bg-white outline-none lg:h-[60dvh]">
          <Drawer.Handle className="mt-3" />
          <Drawer.Title className="sr-only">Questions you can ask</Drawer.Title>
          <div className="mx-auto w-full max-w-2xl flex-1 space-y-6 overflow-y-auto p-5">
            {drawerGroups.map((g) => (
              <div key={g.name}>
                <h3 className="mb-2 font-semibold text-neutral-500">{g.name}</h3>
                <div className="space-y-2">
                  {g.questions.map((q) => {
                    const hot = highlighted.includes(q);
                    return (
                      <motion.button key={q} whileHover="hover" whileTap={{ scale: 0.98 }} onClick={() => { onOpenChange(false); onAsk(q); }}
                        className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left ${hot ? "bg-black text-white" : "bg-neutral-100 hover:bg-neutral-200"}`}>
                        {hot && <Sparkles size={16} className="shrink-0" />}
                        <span className="flex-1">{q}</span>
                        <motion.span variants={{ hover: { x: 4 } }} transition={{ type: "spring", stiffness: 400, damping: 25 }}><ChevronRight size={16} /></motion.span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
