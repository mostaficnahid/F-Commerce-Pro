import { Sun, Moon, Palette, Check } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useTheme, ThemeAccent } from "@/context/theme-context";

/* ─────────────────────────────────────────────
   Accent colour definitions
───────────────────────────────────────────── */
const ACCENTS: { key: ThemeAccent; label: string; color: string; ring: string }[] = [
  { key: "indigo", label: "Indigo",  color: "#6366f1", ring: "ring-indigo-500" },
  { key: "violet", label: "Violet",  color: "#8b5cf6", ring: "ring-violet-500" },
  { key: "teal",   label: "Teal",    color: "#14b8a6", ring: "ring-teal-500"   },
  { key: "rose",   label: "Rose",    color: "#f43f5e", ring: "ring-rose-500"   },
  { key: "amber",  label: "Amber",   color: "#f59e0b", ring: "ring-amber-500"  },
];

/* ─────────────────────────────────────────────
   1. ModeToggle — animated sun/moon pill toggle
      Use this everywhere a quick toggle is needed
───────────────────────────────────────────── */
export function ModeToggle({ className = "" }: { className?: string }) {
  const { mode, toggleMode } = useTheme();
  const dark = mode === "dark";

  return (
    <button
      onClick={toggleMode}
      aria-label={dark ? "Switch to Light mode" : "Switch to Dark mode"}
      className={`relative flex items-center gap-0 rounded-full p-1 transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${className}`}
      style={{
        background: dark
          ? "rgba(255,255,255,0.08)"
          : "rgba(0,0,0,0.06)",
        border: dark
          ? "1.5px solid rgba(255,255,255,0.14)"
          : "1.5px solid rgba(0,0,0,0.10)",
        width: 72,
        height: 36,
      }}
    >
      {/* sliding highlight */}
      <span
        className="absolute top-[3px] h-[26px] w-[30px] rounded-full transition-all duration-300 shadow-md"
        style={{
          left: dark ? "calc(100% - 33px)" : "3px",
          background: dark
            ? "linear-gradient(135deg,#6366f1,#8b5cf6)"
            : "linear-gradient(135deg,#fbbf24,#f59e0b)",
        }}
      />
      {/* sun */}
      <span className={`relative z-10 flex items-center justify-center w-8 h-7 transition-all duration-200 ${dark ? "opacity-40" : "opacity-100"}`}>
        <Sun className="h-3.5 w-3.5" style={{ color: dark ? "#9ca3af" : "#fff" }} />
      </span>
      {/* moon */}
      <span className={`relative z-10 flex items-center justify-center w-8 h-7 transition-all duration-200 ${dark ? "opacity-100" : "opacity-40"}`}>
        <Moon className="h-3.5 w-3.5" style={{ color: dark ? "#fff" : "#6b7280" }} />
      </span>
    </button>
  );
}

/* ─────────────────────────────────────────────
   2. FloatingModeToggle — fixed pill always on screen
      Renders itself; just mount once per page
───────────────────────────────────────────── */
export function FloatingModeToggle() {
  const { mode, accent, toggleMode, setAccent } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const dark = mode === "dark";

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="fixed bottom-6 right-6 z-[999] flex flex-col items-end gap-3">
      {/* Colour swatches panel */}
      {open && (
        <div
          className="rounded-2xl shadow-2xl border p-4 w-56 animate-slide-up"
          style={{
            background: dark ? "rgba(15,20,40,0.97)" : "rgba(255,255,255,0.97)",
            border: dark ? "1px solid rgba(99,102,241,0.2)" : "1px solid rgba(0,0,0,0.08)",
            backdropFilter: "blur(20px)",
          }}
        >
          {/* Mode row */}
          <p className="text-[10px] font-bold uppercase tracking-widest mb-2.5"
            style={{ color: dark ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.35)" }}>
            Appearance
          </p>
          <div className="flex rounded-xl p-1 mb-4"
            style={{ background: dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)" }}>
            {(["light","dark"] as const).map((m) => (
              <button
                key={m}
                onClick={() => { if (mode !== m) toggleMode(); }}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold transition-all"
                style={{
                  background: mode === m
                    ? dark ? "rgba(99,102,241,0.3)" : "#fff"
                    : "transparent",
                  color: mode === m
                    ? dark ? "#a5b4fc" : "#6366f1"
                    : dark ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.35)",
                  boxShadow: mode === m && !dark ? "0 1px 4px rgba(0,0,0,0.1)" : "none",
                }}
              >
                {m === "light" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                {m === "light" ? "Light" : "Dark"}
              </button>
            ))}
          </div>

          {/* Accent colours */}
          <p className="text-[10px] font-bold uppercase tracking-widest mb-2.5"
            style={{ color: dark ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.35)" }}>
            Accent Colour
          </p>
          <div className="flex gap-2.5 flex-wrap">
            {ACCENTS.map((a) => (
              <button
                key={a.key}
                onClick={() => setAccent(a.key)}
                title={a.label}
                className="w-9 h-9 rounded-full relative flex items-center justify-center transition-all hover:scale-110 focus:outline-none"
                style={{
                  background: a.color,
                  outline: accent === a.key ? `3px solid ${a.color}` : "none",
                  outlineOffset: "2px",
                  boxShadow: accent === a.key ? `0 0 12px ${a.color}60` : "none",
                }}
              >
                {accent === a.key && <Check className="h-4 w-4 text-white stroke-[3]" />}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* FAB button */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 px-4 py-2.5 rounded-2xl font-bold text-sm shadow-2xl transition-all hover:scale-105 hover:-translate-y-0.5 focus:outline-none"
        style={{
          background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
          boxShadow: "0 4px 20px rgba(99,102,241,0.5), 0 2px 8px rgba(0,0,0,0.2)",
          color: "#fff",
        }}
        aria-label="Theme settings"
      >
        {dark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        <span>{dark ? "Dark" : "Light"}</span>
        <Palette className="h-3.5 w-3.5 opacity-70" />
      </button>
    </div>
  );
}

/* ─────────────────────────────────────────────
   3. ThemeToggle — sidebar panel (kept for dashboard)
───────────────────────────────────────────── */
interface ThemeToggleProps {
  variant?: "icon" | "panel";
}

export function ThemeToggle({ variant = "icon" }: ThemeToggleProps) {
  const { mode, accent, toggleMode, setAccent } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  if (variant === "panel") {
    return <SidebarThemePanel />;
  }

  return (
    <div ref={ref} className="relative">
      <ModeToggle />
    </div>
  );
}

/* ─────────────────────────────────────────────
   4. SidebarThemePanel — used in dashboard sidebar
───────────────────────────────────────────── */
function SidebarThemePanel() {
  const { mode, accent, toggleMode, setAccent } = useTheme();
  const dark = mode === "dark";

  return (
    <div className="rounded-2xl border p-4 bg-card border-border space-y-4">
      {/* Mode toggle */}
      <div>
        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2">Appearance</p>
        <div className="flex rounded-xl p-1 bg-muted">
          {(["light","dark"] as const).map((m) => (
            <button
              key={m}
              onClick={() => { if (mode !== m) toggleMode(); }}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold transition-all"
              style={{
                background: mode === m
                  ? dark ? "rgba(99,102,241,0.25)" : "#fff"
                  : "transparent",
                color: mode === m ? "hsl(var(--primary))" : "hsl(var(--muted-foreground))",
                boxShadow: mode === m && !dark ? "0 1px 4px rgba(0,0,0,0.1)" : "none",
              }}
            >
              {m === "light" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              {m === "light" ? "Light" : "Dark"}
            </button>
          ))}
        </div>
      </div>

      {/* Accent colours */}
      <div>
        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2">Accent</p>
        <div className="flex gap-2.5 flex-wrap">
          {ACCENTS.map((a) => (
            <button
              key={a.key}
              onClick={() => setAccent(a.key)}
              title={a.label}
              className="w-8 h-8 rounded-full relative flex items-center justify-center transition-all hover:scale-110 focus:outline-none"
              style={{
                background: a.color,
                outline: accent === a.key ? `3px solid ${a.color}` : "none",
                outlineOffset: "2px",
                boxShadow: accent === a.key ? `0 0 10px ${a.color}55` : "none",
              }}
            >
              {accent === a.key && <Check className="h-3 w-3 text-white stroke-[3]" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
