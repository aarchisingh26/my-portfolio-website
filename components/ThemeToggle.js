"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "./ui/Icons";

/**
 * Switches between light and dark themes. The initial theme is applied before
 * paint by the inline script in app/layout.js (saved choice, else OS preference).
 */
export default function ThemeToggle({ className = "" }) {
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setTheme(next);
  };

  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={theme === null ? undefined : isDark}
      title={isDark ? "Light mode" : "Dark mode"}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors duration-base ease-out hover:bg-ink/5 ${className}`}
    >
      {/* Render nothing until mounted so server and client markup match. */}
      {theme && (isDark ? <Sun /> : <Moon />)}
    </button>
  );
}
