"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type Scheme = "light" | "dark";

function getRenderedScheme(): Scheme {
  if (typeof document === "undefined") return "light";
  const meta = document.querySelector('meta[name="color-scheme"]')?.getAttribute("content");
  return meta === "dark" ? "dark" : "light";
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("theme-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("theme-change", callback);
  };
}

export function ThemeToggle() {
  const rendered = useSyncExternalStore<Scheme>(
    subscribe,
    getRenderedScheme,
    () => "light"
  );

  const toggle = () => {
    const target: Scheme = getRenderedScheme() === "dark" ? "light" : "dark";
    const meta = document.querySelector('meta[name="color-scheme"]');

    try {
      localStorage.setItem("color-scheme", target);
    } catch {
      // Ignore storage failures
    }
    if (meta) meta.setAttribute("content", target);

    window.dispatchEvent(new Event("theme-change"));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={rendered === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      title={rendered === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition hover:border-[var(--border-hover)] hover:bg-[var(--surface-muted)] cursor-pointer"
    >
      {rendered === "dark" ? (
        <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-indigo-600" aria-hidden="true" />
      )}
    </button>
  );
}
