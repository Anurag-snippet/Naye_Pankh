import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const THEME_KEY = "theme";

type Theme = "light" | "dark";

function getSavedTheme(): Theme | null {
  if (typeof window === "undefined") {
    return null;
  }

  const stored = localStorage.getItem(THEME_KEY);
  if (stored === "light" || stored === "dark") {
    return stored;
  }

  return null;
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");
  const nextTheme = theme === "dark" ? "light" : "dark";

  useEffect(() => {
    const savedTheme = getSavedTheme();
    setTheme(savedTheme ?? "light");
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  return (
    <button
      type="button"
      onClick={() => setTheme(nextTheme)}
      aria-label={`Switch to ${nextTheme} mode`}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-cream/80 text-ink transition-colors hover:bg-ink/10 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring dark:bg-ink/10 dark:text-cream"
    >
      {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
