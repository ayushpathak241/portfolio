"use client";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const apply = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // Storage can be blocked; the choice then lasts until reload.
    }
  };

  // Browsers without view transitions, and reduced motion, switch at once.
  const toggle = () => {
    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) apply();
    else document.startViewTransition(apply);
  };

  return (
    <button onClick={toggle} aria-label="Toggle dark mode" className="fixed top-4 left-4 z-30 grid place-items-center rounded-full p-2 transition hover:bg-neutral-100 active:scale-[0.97]">
      <Moon size={22} className="theme-icon theme-moon" />
      <Sun size={22} className="theme-icon theme-sun" />
    </button>
  );
}
