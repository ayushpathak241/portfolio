import { Info } from "lucide-react";

export function Credit() {
  return (
    <>
      <button popoverTarget="credit" aria-label="About this site" className="fixed top-4 right-4 z-30 rounded-full p-2 transition hover:bg-neutral-100">
        <Info size={22} />
      </button>
      {/* A native popover: a click outside or Escape closes it. */}
      <p id="credit" popover="auto" className="fade fixed inset-auto top-16 right-4 m-0 rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-600 shadow-lg">
        Design inspired by{" "}
        <a href="https://www.aaabadcode.com" target="_blank" rel="noreferrer" className="underline underline-offset-2">aaabadcode.com</a>
      </p>
    </>
  );
}
