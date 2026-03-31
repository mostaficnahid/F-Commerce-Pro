import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type ThemeMode = "light" | "dark";
export type ThemeAccent = "indigo" | "violet" | "teal" | "rose" | "amber";

interface ThemeContextType {
  mode: ThemeMode;
  accent: ThemeAccent;
  toggleMode: () => void;
  setAccent: (accent: ThemeAccent) => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

const STORAGE_MODE = "fct-theme-mode";
const STORAGE_ACCENT = "fct-theme-accent";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>(() => {
    const stored = localStorage.getItem(STORAGE_MODE) as ThemeMode | null;
    if (stored === "light" || stored === "dark") return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  const [accent, setAccentState] = useState<ThemeAccent>(() => {
    const stored = localStorage.getItem(STORAGE_ACCENT) as ThemeAccent | null;
    return stored || "indigo";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (mode === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem(STORAGE_MODE, mode);
  }, [mode]);

  useEffect(() => {
    document.documentElement.setAttribute("data-accent", accent);
    localStorage.setItem(STORAGE_ACCENT, accent);
  }, [accent]);

  const toggleMode = () => {
    const next = mode === "light" ? "dark" : "light";

    const applyClass = () => {
      const root = document.documentElement;
      if (next === "dark") root.classList.add("dark");
      else root.classList.remove("dark");
    };

    if ((document as any).startViewTransition) {
      (document as any).startViewTransition(() => {
        applyClass();
      });
    } else {
      applyClass();
    }

    setMode(next);
    localStorage.setItem(STORAGE_MODE, next);
  };
  const setAccent = (a: ThemeAccent) => setAccentState(a);

  return (
    <ThemeContext.Provider value={{ mode, accent, toggleMode, setAccent }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
