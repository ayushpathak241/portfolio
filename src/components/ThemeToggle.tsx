"use client";
import { useEffect, useRef } from "react";
import { InkTransition } from "./ink/inkTransition";

// Button and sun/moon icon adapted from Ink Bleed (MIT, (c) 2026 Codemure). See ./ink/LICENSE.
export function ThemeToggle() {
  const button = useRef<HTMLButtonElement>(null);
  const ink = useRef<InkTransition | null>(null);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.className = "ink-canvas";
    canvas.setAttribute("aria-hidden", "true");
    canvas.setAttribute("data-html2canvas-ignore", "");
    document.body.append(canvas);
    const transition = new InkTransition(canvas, button.current);
    ink.current = transition;
    button.current?.setAttribute("aria-pressed", String(document.documentElement.classList.contains("dark")));
    return () => {
      transition.destroy();
      canvas.remove();
    };
  }, []);

  return (
    <button
      ref={button}
      // detail is 0 for a keyboard click: the ink then spreads from the button.
      onClick={(e) => void ink.current?.toggle(e.detail === 0 ? undefined : { x: e.clientX, y: e.clientY })}
      aria-label="Toggle dark mode"
      data-ink-live
      className="theme-toggle fixed top-4 left-4 z-[1001] grid place-items-center rounded-full border border-neutral-200 bg-white p-2"
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" className="overflow-visible">
        <path className="theme-toggle__body fill-current" d="M12 7a5 5 0 1 1 0 10a5 5 0 1 1 0-10z" />
        <g className="theme-toggle__rays stroke-current [stroke-linecap:round] [stroke-width:1.6]">
          {[
            [12, 1.5, 12, 3.5], [12, 20.5, 12, 22.5], [1.5, 12, 3.5, 12], [20.5, 12, 22.5, 12],
            [4.58, 4.58, 6, 6], [18, 18, 19.42, 19.42], [4.58, 19.42, 6, 18], [18, 6, 19.42, 4.58],
          ].map(([x1, y1, x2, y2]) => <line key={`${x1}-${y1}`} x1={x1} y1={y1} x2={x2} y2={y2} />)}
        </g>
      </svg>
    </button>
  );
}
