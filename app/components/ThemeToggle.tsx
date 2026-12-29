"use client";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme !== "dark" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("kz-theme", next);
    } catch {}
  }

  return (
    <button
      onClick={toggle}
      aria-label="Toggle color theme"
      title="Toggle color theme"
      className="flex h-11 w-11 items-center justify-center rounded-full border border-(--on-primary) bg-transparent text-(--on-primary) transition-colors hover:bg-(--on-primary) hover:text-(--canvas-night)"
    >
      <Moon className="theme-icon-moon h-4 w-4" />
      <Sun className="theme-icon-sun h-4 w-4" />
    </button>
  );
}
