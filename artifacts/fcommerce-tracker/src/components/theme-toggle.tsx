import { Sun, Moon, Palette, Check } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useTheme, ThemeAccent } from "@/context/theme-context";

const ACCENTS: { key: ThemeAccent; label: string; color: string; ring: string }[] = [
  { key: "indigo", label: "Indigo",  color: "#6366f1", ring: "ring-indigo-500" },
  { key: "violet", label: "Violet",  color: "#8b5cf6", ring: "ring-violet-500" },
  { key: "teal",   label: "Teal",    color: "#14b8a6", ring: "ring-teal-500"   },
  { key: "rose",   label: "Rose",    color: "#f43f5e", ring: "ring-rose-500"   },
  { key: "amber",  label: "Amber",   color: "#f59e0b", ring: "ring-amber-500"  },
];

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
    return <ThemePanel />;
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        title="Change theme"
        className="flex items-center gap-1.5 px-3 py-2 rounded-xl border transition-all duration-200 hover:scale-105
          border-white/20 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm"
        aria-label="Theme settings"
      >
        <Palette className="h-4 w-4" />
        <span className="hidden sm:inline text-xs font-bold">Theme</span>
      </button>

      {open && (
        <div className="absolute right-0 top-11 z-[200] w-52 rounded-2xl shadow-2xl border p-3 animate-slide-up
          bg-[#111827]/95 border-white/10 backdrop-blur-xl text-white">
          <ThemePopoverContent mode={mode} accent={accent} toggleMode={toggleMode} setAccent={setAccent} onClose={() => setOpen(false)} />
        </div>
      )}
    </div>
  );
}

function ThemePanel() {
  const { mode, accent, toggleMode, setAccent } = useTheme();
  return (
    <div className="rounded-2xl border p-4 bg-card border-border">
      <ThemePopoverContent mode={mode} accent={accent} toggleMode={toggleMode} setAccent={setAccent} />
    </div>
  );
}

function ThemePopoverContent({
  mode, accent, toggleMode, setAccent, onClose,
}: {
  mode: string; accent: ThemeAccent;
  toggleMode: () => void; setAccent: (a: ThemeAccent) => void;
  onClose?: () => void;
}) {
  return (
    <>
      {/* Mode row */}
      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Appearance</p>
      <div className="flex gap-2 mb-4">
        {(["light", "dark"] as const).map((m) => (
          <button
            key={m}
            onClick={() => { if (mode !== m) toggleMode(); onClose?.(); }}
            className={`flex-1 flex flex-col items-center gap-1.5 py-2.5 rounded-xl border text-xs font-bold transition-all
              ${mode === m
                ? "border-primary bg-primary/10 text-primary"
                : "border-border text-muted-foreground hover:border-primary/30 hover:bg-muted"
              }`}
          >
            {m === "light" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            {m.charAt(0).toUpperCase() + m.slice(1)}
          </button>
        ))}
      </div>

      {/* Accent row */}
      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Accent Colour</p>
      <div className="flex items-center gap-2 flex-wrap">
        {ACCENTS.map((a) => (
          <button
            key={a.key}
            onClick={() => { setAccent(a.key); }}
            title={a.label}
            className={`w-8 h-8 rounded-full relative flex items-center justify-center transition-all hover:scale-110
              ring-2 ring-offset-2 ring-offset-background
              ${accent === a.key ? a.ring : "ring-transparent"}
            `}
            style={{ background: a.color }}
          >
            {accent === a.key && <Check className="h-3.5 w-3.5 text-white stroke-[3]" />}
          </button>
        ))}
      </div>
    </>
  );
}
