import { Link } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Redirect } from "wouter";
import {
  Package2, BarChart3, FileText, Download, CheckCircle,
  ShoppingBag, MessageCircle, Instagram, Phone, ArrowRight,
  Star, TrendingUp, Shield, Zap, Users, Menu, X, Sparkles,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { useTheme } from "@/context/theme-context";

export default function Landing() {
  const { user, isLoading } = useAuth();
  const { mode } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  const D = mode === "dark"; // shorthand: true = dark, false = light

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (isLoading) return null;
  if (user) return <Redirect to="/dashboard" />;

  /* ── Color tokens ─────────────────────────────────── */
  const bg0   = D ? "#080c1a" : "#f5f7ff";
  const bg1   = D ? "#0b1020" : "#eef1fb";
  const bg2   = D ? "#080c1a" : "#ffffff";
  const navBg = scrollY > 40
    ? D ? "rgba(8,12,26,0.93)" : "rgba(255,255,255,0.96)"
    : "transparent";
  const navBorder = scrollY > 40
    ? D ? "1px solid rgba(99,102,241,0.15)" : "1px solid rgba(99,102,241,0.12)"
    : "none";

  const h1  = D ? "text-white" : "text-gray-900";
  const h2  = D ? "text-white" : "text-gray-900";
  const p1  = D ? "text-gray-400" : "text-gray-600";
  const p2  = D ? "text-gray-500" : "text-gray-500";
  const tag = D ? "text-indigo-300 bg-indigo-500/10 border-indigo-500/25" : "text-indigo-700 bg-indigo-50 border-indigo-200";
  const pillBadge = D ? "text-indigo-300 border-indigo-500/30 bg-indigo-500/10" : "text-indigo-700 border-indigo-200 bg-indigo-50";
  const navLink = D ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-gray-900";
  const signIn  = D ? "text-gray-300 hover:text-white" : "text-gray-600 hover:text-gray-900";

  const cardBg  = D ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,1)";
  const cardBorder = D ? "1px solid rgba(255,255,255,0.07)" : "1px solid rgba(0,0,0,0.07)";
  const cardShadow = D ? "none" : "0 4px 20px rgba(0,0,0,0.06)";

  const floatCard = D
    ? "bg-white/10 backdrop-blur-xl border border-white/20"
    : "bg-white border border-gray-100 shadow-xl";
  const floatText = D ? "text-white" : "text-gray-900";
  const floatSub  = D ? "text-gray-400" : "text-gray-500";

  const dotGrid = D
    ? "radial-gradient(circle, rgba(99,102,241,0.6) 1px, transparent 1px)"
    : "radial-gradient(circle, rgba(99,102,241,0.2) 1px, transparent 1px)";
  const orbA = D ? "rgba(99,102,241,0.25)" : "rgba(99,102,241,0.10)";
  const orbB = D ? "rgba(6,182,212,0.20)"  : "rgba(6,182,212,0.10)";
  const orbC = D ? "rgba(139,92,246,0.10)" : "rgba(139,92,246,0.06)";

  const stripBg = D ? "#0b1020" : "#f0f4ff";
  const statBg  = D ? "#0b1020" : "#eef1fb";
  const ctaBg   = D
    ? "linear-gradient(135deg,#1e1b4b,#0f172a,#164e63,#0f172a,#1e1b4b)"
    : "linear-gradient(135deg,#ede9fe,#dbeafe,#cffafe,#dbeafe,#ede9fe)";
  const ctaH = D ? "text-white" : "text-gray-900";
  const footerBg = D ? "#050810" : "#f1f5f9";
  const footerBorder = D ? "border-white/5" : "border-gray-200";
  const footerText = D ? "text-gray-600" : "text-gray-400";
  const footerLink = D ? "text-gray-600 hover:text-indigo-400" : "text-gray-500 hover:text-indigo-600";

  return (
    <div className="min-h-screen font-body overflow-x-hidden" style={{ background: bg0, transition: "background 0.3s ease" }}>

      {/* ── NAV ── */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 lg:px-12 h-16"
        style={{ background: navBg, backdropFilter: scrollY > 40 ? "blur(20px)" : "none", borderBottom: navBorder, transition: "all 0.4s ease" }}>
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="relative">
            <div className="absolute inset-0 bg-indigo-500/60 rounded-lg blur-md" />
            <div className="relative bg-gradient-to-br from-indigo-500 to-cyan-500 p-1.5 rounded-lg">
              <Package2 className="h-5 w-5 text-white" />
            </div>
          </div>
          <span className={`font-display font-bold text-base tracking-tight ${D ? "text-white" : "text-gray-900"}`}>
            F-Commerce <span className="text-indigo-500">Tracker</span>
            <span className={`ml-1.5 text-[10px] font-bold px-1.5 py-0.5 rounded-md align-middle ${pillBadge}`}>PRO</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {["Home","Features","Implementation","Contact"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className={`text-sm font-semibold transition-colors ${navLink}`}>{l}</a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle variant="icon" />
          <Link href="/login">
            <button className={`px-4 py-2 text-sm font-bold transition-colors ${signIn}`}>Sign In</button>
          </Link>
          <Link href="/register">
            <button className="relative overflow-hidden px-5 py-2.5 text-sm font-bold text-white rounded-xl transition-all hover:-translate-y-0.5 group"
              style={{ background: "linear-gradient(135deg,#6366f1,#06b6d4)" }}>
              <span className="relative z-10">Get Started Free</span>
              <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors" />
            </button>
          </Link>
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className={`md:hidden ${D ? "text-gray-300 hover:text-white" : "text-gray-600 hover:text-gray-900"}`}>
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {menuOpen && (
        <div className={`fixed top-16 left-0 right-0 z-40 backdrop-blur-xl border-b px-6 py-5 space-y-4 ${D ? "bg-[#0f1429]/95 border-indigo-500/20" : "bg-white/95 border-gray-200"}`}>
          {["Home","Features","Implementation","Contact"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)} className={`block text-sm font-semibold ${navLink}`}>{l}</a>
          ))}
          <div className="flex gap-3 pt-2">
            <Link href="/login"><button className={`flex-1 py-2.5 text-sm font-bold border rounded-xl ${D ? "border-indigo-500/30 text-indigo-300" : "border-indigo-200 text-indigo-700"}`}>Sign In</button></Link>
            <Link href="/register"><button className="flex-1 py-2.5 text-sm font-bold text-white rounded-xl" style={{ background: "linear-gradient(135deg,#6366f1,#06b6d4)" }}>Get Started</button></Link>
          </div>
        </div>
      )}

      {/* ── HERO ── */}
      <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 animate-gradient"
          style={{ background: D ? "linear-gradient(135deg,#080c1a,#0f1a3a,#0c1f3f,#080c1a)" : "linear-gradient(135deg,#f5f7ff,#eef0ff,#f0f8ff,#f5f7ff)", backgroundSize: "400% 400%" }} />
        {/* Dot grid */}
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: dotGrid, backgroundSize: "40px 40px" }} />
        {/* Orbs */}
        <div className="absolute top-20 left-1/4 w-80 h-80 rounded-full animate-orb-a pointer-events-none"
          style={{ background: `radial-gradient(circle, ${orbA} 0%, transparent 70%)`, filter: "blur(40px)" }} />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 rounded-full animate-orb-b pointer-events-none"
          style={{ background: `radial-gradient(circle, ${orbB} 0%, transparent 70%)`, filter: "blur(50px)" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none animate-orb-c"
          style={{ background: `radial-gradient(circle, ${orbC} 0%, transparent 70%)`, filter: "blur(60px)" }} />
        {/* Rings */}
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full animate-spin-slow pointer-events-none ${D ? "border border-indigo-500/8" : "border border-indigo-300/15"}`} />
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full animate-spin-slow pointer-events-none ${D ? "border border-cyan-500/6" : "border border-cyan-300/10"}`} style={{ animationDirection:"reverse", animationDuration:"30s" }} />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full pt-24 pb-16">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left */}
            <div className="space-y-8 animate-slide-up">
              <div className={`inline-flex items-center gap-2 border rounded-full px-4 py-1.5 ${pillBadge}`}>
                <Sparkles className="h-3.5 w-3.5 text-indigo-400 animate-pulse" />
                <span className="text-xs font-bold tracking-wide">Bangladesh's #1 F-Commerce Platform</span>
              </div>

              <div>
                <div className="font-display font-extrabold text-[5.5rem] leading-none tracking-tighter mb-2">
                  <span className="text-gradient-animated">FCT</span>
                </div>
                <h1 className={`font-display font-bold text-3xl lg:text-4xl tracking-tight leading-tight ${h1}`}>
                  F-Commerce<br />
                  <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg,#818cf8,#06b6d4)" }}>Tracker Pro</span>
                </h1>
              </div>

              <p className={`text-base leading-relaxed max-w-md font-medium ${p1}`}>
                The complete order management platform for Bangladesh's Facebook, WhatsApp &amp; Instagram sellers. Track orders, generate invoices, manage bKash/Nagad payments — all in one powerful dashboard.
              </p>

              <div className="flex flex-wrap gap-2">
                {["Order Tracking","Invoice PDF","bKash · Nagad","CSV Export","Multi-channel","Revenue Analytics"].map((t) => (
                  <span key={t} className={`text-xs font-bold px-3 py-1 rounded-full border ${tag}`}>{t}</span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link href="/register">
                  <button className="relative overflow-hidden flex items-center gap-2 px-7 py-3.5 text-base font-bold text-white rounded-2xl shadow-2xl group transition-all hover:-translate-y-1"
                    style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6,#06b6d4)", boxShadow: "0 0 30px rgba(99,102,241,0.4), 0 4px 20px rgba(0,0,0,0.2)" }}>
                    <span className="relative z-10">Get Started Free</span>
                    <ArrowRight className="h-4 w-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                    <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors" />
                  </button>
                </Link>
                <Link href="/login">
                  <button className={`flex items-center gap-2 px-7 py-3.5 text-base font-bold rounded-2xl border transition-all ${D ? "text-gray-300 border-gray-600/50 hover:border-indigo-500/50 hover:text-white hover:bg-indigo-500/10" : "text-gray-700 border-gray-300 hover:border-indigo-400 hover:text-indigo-700 hover:bg-indigo-50"}`}>
                    View Demo
                  </button>
                </Link>
              </div>

              <div className="flex items-center gap-5 pt-1">
                <div className="flex -space-x-2">
                  {["A","R","N","K","F"].map((l,i) => (
                    <div key={i} className="w-9 h-9 rounded-full border-2 flex items-center justify-center text-xs font-bold text-white shadow-lg"
                      style={{ borderColor: D ? "#080c1a" : "#f5f7ff", background: ["linear-gradient(135deg,#6366f1,#8b5cf6)","linear-gradient(135deg,#0891b2,#06b6d4)","linear-gradient(135deg,#10b981,#34d399)","linear-gradient(135deg,#8b5cf6,#ec4899)","linear-gradient(135deg,#f59e0b,#ef4444)"][i] }}>
                      {l}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-0.5">
                    {[1,2,3,4,5].map((s) => <Star key={s} className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />)}
                  </div>
                  <p className={`text-xs font-semibold mt-0.5 ${p2}`}>Trusted by 10,000+ BD sellers</p>
                </div>
              </div>
            </div>

            {/* Right: 3D Laptop */}
            <div className="relative flex justify-center lg:justify-end" style={{ perspective: "1200px" }}>
              <div className="animate-float-slow relative" style={{ transformStyle: "preserve-3d" }}>
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-16 blur-2xl rounded-full"
                  style={{ background: "linear-gradient(90deg, rgba(99,102,241,0.6), rgba(6,182,212,0.4))" }} />
                <Laptop3D isDark={D} />

                {/* Floating card A */}
                <div className={`absolute -top-10 -right-8 animate-float-a ${floatCard} rounded-2xl p-3.5 w-44 shadow-2xl`}
                  style={D ? { boxShadow: "0 8px 32px rgba(99,102,241,0.3), inset 0 1px 0 rgba(255,255,255,0.1)" } : {}}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg,#10b981,#34d399)" }}>
                      <CheckCircle className="h-3.5 w-3.5 text-white" />
                    </div>
                    <span className={`text-[11px] font-bold ${floatText}`}>Invoice Sent</span>
                  </div>
                  <div className={`text-[9px] mb-2 ${floatSub}`}>INV-00248 · Fatema Akter</div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-green-500">৳2,400</span>
                    <span className="text-[9px] bg-green-500/20 text-green-600 border border-green-400/30 px-2 py-0.5 rounded-full font-bold">Paid ✓</span>
                  </div>
                </div>

                {/* Floating card B */}
                <div className={`absolute -bottom-6 -left-12 animate-float-b ${floatCard} rounded-2xl p-3.5 w-44`}
                  style={D ? { boxShadow: "0 8px 32px rgba(6,182,212,0.3), inset 0 1px 0 rgba(255,255,255,0.1)" } : {}}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)" }}>
                      <TrendingUp className="h-3.5 w-3.5 text-white" />
                    </div>
                    <span className={`text-[11px] font-bold ${floatText}`}>Revenue</span>
                  </div>
                  <div className="font-display font-extrabold text-xl text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg,#818cf8,#06b6d4)" }}>৳1,24,500</div>
                  <div className="text-[9px] text-green-500 font-bold mt-1">↑ 18.4% this month</div>
                  <div className="mt-2 h-1 bg-gray-200/30 rounded-full overflow-hidden">
                    <div className="h-full rounded-full animate-gradient" style={{ width: "72%", background: "linear-gradient(90deg,#6366f1,#06b6d4)", backgroundSize: "200% 100%" }} />
                  </div>
                </div>

                {/* Floating card C */}
                <div className={`absolute top-1/3 -right-16 animate-float-c ${floatCard} rounded-2xl p-3.5 w-36`}
                  style={D ? { boxShadow: "0 8px 32px rgba(139,92,246,0.3), inset 0 1px 0 rgba(255,255,255,0.1)" } : {}}>
                  <div className={`text-[10px] font-bold mb-2.5 ${floatText}`}>Source Split</div>
                  {[
                    { label: "Facebook", pct: 72, color: "linear-gradient(90deg,#3b82f6,#2563eb)" },
                    { label: "WhatsApp", pct: 48, color: "linear-gradient(90deg,#10b981,#059669)" },
                    { label: "Instagram", pct: 33, color: "linear-gradient(90deg,#ec4899,#d946ef)" },
                  ].map((b) => (
                    <div key={b.label} className="mb-2">
                      <div className="flex justify-between mb-0.5">
                        <span className={`text-[8px] ${floatSub}`}>{b.label}</span>
                        <span className={`text-[8px] font-bold ${floatText}`}>{b.pct}%</span>
                      </div>
                      <div className={`h-1.5 rounded-full overflow-hidden ${D ? "bg-white/10" : "bg-gray-100"}`}>
                        <div className="h-full rounded-full" style={{ width: `${b.pct}%`, background: b.color }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{ background: `linear-gradient(to bottom, transparent, ${bg0})` }} />
      </section>

      {/* ── CHANNELS ── */}
      <section className="relative border-y py-12" style={{ background: stripBg, borderColor: D ? "rgba(99,102,241,0.1)" : "rgba(99,102,241,0.08)" }}>
        <div className="max-w-4xl mx-auto px-6">
          <p className={`text-center text-[10px] font-bold uppercase tracking-widest mb-8 ${D ? "text-gray-600" : "text-gray-400"}`}>All your sales channels unified</p>
          <div className="flex items-center justify-center gap-10 lg:gap-16 flex-wrap">
            {[
              { Icon: ShoppingBag, label: "Facebook", grd: "from-blue-600 to-blue-500" },
              { Icon: MessageCircle, label: "WhatsApp", grd: "from-green-600 to-green-500" },
              { Icon: Instagram, label: "Instagram", grd: "from-pink-600 to-purple-600" },
              { Icon: Phone, label: "Direct Call", grd: "from-indigo-600 to-violet-600" },
            ].map(({ Icon, label, grd }) => (
              <div key={label} className="flex flex-col items-center gap-2 group cursor-default">
                <div className={`bg-gradient-to-br ${grd} p-3 rounded-xl shadow-lg group-hover:-translate-y-1 group-hover:shadow-xl transition-all duration-300`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <span className={`text-xs font-bold transition-colors ${D ? "text-gray-500 group-hover:text-gray-300" : "text-gray-500 group-hover:text-gray-700"}`}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="relative py-28 overflow-hidden" style={{ background: bg2 }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: dotGrid, backgroundSize: "60px 60px" }} />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <div className={`inline-flex items-center gap-2 border rounded-full px-4 py-1.5 mb-5 ${pillBadge}`}>
              <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
              <span className="text-xs font-bold tracking-wide">Platform Features</span>
            </div>
            <h2 className={`font-display font-bold text-3xl lg:text-5xl tracking-tight mb-4 ${h2}`}>
              Everything your shop needs
            </h2>
            <p className={`max-w-xl mx-auto font-medium ${p2}`}>One dashboard to run your entire F-Commerce operation</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: ShoppingBag, title: "Order Management", desc: "Track every order — Pending, Processing, Delivered, Cancelled with real-time status updates.", grd: "from-indigo-500 to-violet-500" },
              { icon: FileText,    title: "Invoice Generation", desc: "Professional invoices with bKash/Nagad details. Print or download as vector PDF instantly.", grd: "from-cyan-500 to-teal-500" },
              { icon: BarChart3,   title: "Revenue Dashboard", desc: "Daily, weekly and monthly revenue analytics in ৳ BDT. Full shop performance overview.", grd: "from-violet-500 to-purple-600" },
              { icon: Download,    title: "CSV Export", desc: "Export all order data to Excel-compatible CSV. Your data, always in your hands.", grd: "from-orange-500 to-amber-500" },
              { icon: Shield,      title: "Payment Tracking", desc: "bKash, Nagad, Cash on Delivery, Bank Transfer — every payment method tracked.", grd: "from-green-500 to-emerald-500" },
              { icon: Users,       title: "Multi-channel", desc: "See which channel drives the most orders. Facebook, WhatsApp, Instagram, Direct.", grd: "from-pink-500 to-rose-500" },
            ].map((f) => (
              <div key={f.title} className="card-3d group relative rounded-2xl p-6 cursor-default transition-all"
                style={{ background: cardBg, border: cardBorder, boxShadow: cardShadow }}>
                <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none ${D ? "" : "bg-indigo-50/40"}`}
                  style={D ? { background: "linear-gradient(135deg,rgba(99,102,241,0.07),rgba(6,182,212,0.05))" } : {}} />
                <div className={`relative bg-gradient-to-br ${f.grd} w-12 h-12 rounded-xl flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <f.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className={`relative font-display font-bold text-base mb-2 ${D ? "text-white" : "text-gray-900"}`}>{f.title}</h3>
                <p className={`relative text-sm font-medium leading-relaxed ${p1}`}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-20 border-y relative overflow-hidden" style={{ background: statBg, borderColor: D ? "rgba(99,102,241,0.1)" : "rgba(99,102,241,0.08)" }}>
        <div className="absolute inset-0 animate-orb-a pointer-events-none"
          style={{ background: `radial-gradient(ellipse at center, ${D ? "rgba(99,102,241,0.08)" : "rgba(99,102,241,0.05)"} 0%, transparent 70%)` }} />
        <div className="relative max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-3 gap-8 text-center">
            {[
              { val: "10,000+", label: "Active Sellers",    grd: "from-indigo-500 to-violet-500" },
              { val: "৳5 Crore+", label: "Revenue Tracked", grd: "from-cyan-500 to-teal-500"    },
              { val: "99.9%",   label: "Platform Uptime",   grd: "from-green-500 to-emerald-500" },
            ].map((s) => (
              <div key={s.label}>
                <div className={`font-display font-extrabold text-3xl lg:text-5xl text-transparent bg-clip-text bg-gradient-to-r ${s.grd} mb-2`}>{s.val}</div>
                <div className={`text-sm font-semibold ${p2}`}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="implementation" className="py-28 relative overflow-hidden" style={{ background: bg0 }}>
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg,transparent,rgba(99,102,241,0.4),transparent)" }} />
        <div className="relative max-w-5xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-3">Implementation</p>
            <h2 className={`font-display font-bold text-3xl lg:text-5xl tracking-tight ${h2}`}>Get running in 3 steps</h2>
          </div>

          <div className="relative grid md:grid-cols-3 gap-8">
            <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-px"
              style={{ background: "linear-gradient(90deg,rgba(99,102,241,0.5),rgba(6,182,212,0.5))" }} />
            {[
              { step:"01", title:"Create Account",  desc:"Register with your shop name. Use username/password, Google, Facebook, or mobile OTP. Free.", grd:"from-indigo-500 to-violet-500" },
              { step:"02", title:"Add Your Orders",  desc:"Enter orders from Facebook, WhatsApp, or Instagram. Assign payment method and source channel.", grd:"from-cyan-500 to-teal-500" },
              { step:"03", title:"Track & Invoice",  desc:"Update delivery status, generate professional PDF invoices, export CSV, monitor revenue.", grd:"from-violet-500 to-pink-500" },
            ].map((s) => (
              <div key={s.step} className="text-center group">
                <div className={`relative bg-gradient-to-br ${s.grd} w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl group-hover:-translate-y-2 transition-all duration-300 animate-glow`}>
                  <span className="font-display font-bold text-2xl text-white">{s.step}</span>
                </div>
                <h3 className={`font-display font-bold text-lg mb-3 ${h2}`}>{s.title}</h3>
                <p className={`text-sm font-medium leading-relaxed ${p1}`}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 relative" style={{ background: bg1 }}>
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <h2 className={`font-display font-bold text-3xl lg:text-4xl tracking-tight mb-3 ${h2}`}>Sellers love it</h2>
            <p className={`font-medium text-sm ${p2}`}>Real feedback from real Bangladesh F-Commerce businesses</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name:"Ayesha Rahman",  shop:"Ayesha Fashion House",   text:"This tool completely transformed how I manage orders. Everything is in one place and the invoices look so professional!" },
              { name:"Karim Hossain",  shop:"BD Electronics Corner",  text:"The bKash/Nagad tracking is exactly what I needed. My customers love receiving proper PDF invoices." },
              { name:"Nusrat Jahan",   shop:"Nusrat's Boutique",      text:"CSV export makes my monthly accounting so easy. I can track which channel brings the most orders!" },
            ].map((t) => (
              <div key={t.name} className="card-3d rounded-2xl p-6 relative overflow-hidden"
                style={{ background: cardBg, border: cardBorder, boxShadow: cardShadow }}>
                <div className="relative">
                  <div className="flex gap-0.5 mb-4">
                    {Array.from({length:5}).map((_,i) => <Star key={i} className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />)}
                  </div>
                  <p className={`text-sm font-medium leading-relaxed mb-5 ${p1}`}>"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm text-white"
                      style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)" }}>{t.name[0]}</div>
                    <div>
                      <div className={`font-bold text-sm ${D ? "text-white" : "text-gray-900"}`}>{t.name}</div>
                      <div className={`text-[10px] ${p2}`}>{t.shop}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section id="contact" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 animate-gradient" style={{ background: ctaBg, backgroundSize: "400% 400%" }} />
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: `radial-gradient(circle, ${D ? "rgba(99,102,241,0.4)" : "rgba(99,102,241,0.2)"} 1px, transparent 1px)`, backgroundSize: "30px 30px" }} />
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg,transparent,rgba(99,102,241,0.5),transparent)" }} />

        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <div className={`inline-flex items-center gap-2 border rounded-full px-4 py-1.5 mb-8 ${pillBadge}`}>
            <Zap className="h-3.5 w-3.5 text-yellow-500 animate-pulse" />
            <span className="text-xs font-bold">100% Free to Start</span>
          </div>
          <h2 className={`font-display font-bold text-4xl lg:text-5xl tracking-tight mb-6 ${ctaH}`}>
            Grow your F-Commerce<br />
            <span className="text-gradient-animated">business today</span>
          </h2>
          <p className={`font-medium mb-10 max-w-xl mx-auto leading-relaxed ${p1}`}>
            Join 10,000+ Bangladesh sellers who manage smarter with F-Commerce Tracker Pro. No credit card required.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register">
              <button className="relative overflow-hidden flex items-center gap-2 px-9 py-4 text-base font-bold text-white rounded-2xl group transition-all hover:-translate-y-1"
                style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6,#06b6d4)", boxShadow: "0 0 40px rgba(99,102,241,0.4), 0 8px 30px rgba(0,0,0,0.2)" }}>
                <span className="relative z-10">Get Started Free</span>
                <ArrowRight className="h-4 w-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors" />
              </button>
            </Link>
            <Link href="/login">
              <button className={`flex items-center gap-2 px-9 py-4 text-base font-bold rounded-2xl border transition-all ${D ? "text-gray-300 border-gray-600/50 hover:border-indigo-500/50 hover:text-white hover:bg-white/5" : "text-gray-700 border-gray-400/50 hover:border-indigo-400 hover:text-indigo-700 hover:bg-indigo-50"}`}>
                Sign In
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className={`border-t py-10 ${footerBorder}`} style={{ background: footerBg }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="bg-gradient-to-br from-indigo-500 to-cyan-500 p-1.5 rounded-lg">
              <Package2 className="h-4 w-4 text-white" />
            </div>
            <span className={`font-display font-bold text-sm ${D ? "text-white" : "text-gray-800"}`}>
              F-Commerce Tracker <span className="text-indigo-500">PRO</span>
            </span>
          </div>
          <p className={`text-xs font-medium ${footerText}`}>© {new Date().getFullYear()} F-Commerce Tracker Pro. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/login" className={`text-xs font-semibold transition-colors ${footerLink}`}>Sign In</Link>
            <Link href="/register" className={`text-xs font-semibold transition-colors ${footerLink}`}>Register</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ── 3D LAPTOP ── */
function Laptop3D({ isDark }: { isDark: boolean }) {
  const shellTop    = isDark ? "linear-gradient(145deg,#1e2040,#131629)" : "linear-gradient(145deg,#e8eaf6,#f0f2ff)";
  const shellBorder = isDark ? "rgba(99,102,241,0.3)" : "rgba(99,102,241,0.2)";
  const shellBg     = isDark ? "linear-gradient(160deg,#0d1117,#111827)" : "linear-gradient(160deg,#f8f9ff,#eef1fb)";
  const keyShell    = isDark ? "linear-gradient(180deg,#252840,#1a1c2e)" : "linear-gradient(180deg,#dde1f8,#cdd2f0)";
  const keyBg       = isDark ? "rgba(99,102,241,0.15)" : "rgba(99,102,241,0.12)";
  const keyBorder   = isDark ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.8)";
  const rowBg1      = isDark ? "transparent" : "rgba(255,255,255,0.5)";
  const rowBg2      = isDark ? "rgba(255,255,255,0.01)" : "rgba(255,255,255,0.8)";
  const headerText  = isDark ? "text-gray-500" : "text-gray-400";
  const colLabel    = isDark ? "text-gray-500" : "text-gray-400";

  return (
    <div className="relative" style={{ transform: "perspective(1200px) rotateX(8deg) rotateY(-12deg)", transformStyle: "preserve-3d" }}>
      <div className="relative rounded-t-2xl shadow-2xl overflow-hidden animate-glow"
        style={{ background: shellTop, border: `2px solid ${shellBorder}`, boxShadow: `0 0 0 1px rgba(255,255,255,0.05), 0 30px 80px rgba(0,0,0,0.5), 0 0 60px rgba(99,102,241,0.2)`, minWidth: 420 }}>
        {/* Browser bar */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b" style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.06)" }}>
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <div className="w-3 h-3 rounded-full bg-green-500/70" />
          </div>
          <div className="flex-1 mx-3">
            <div className={`bg-white/6 rounded-md text-[9px] px-3 py-1 text-center font-mono ${headerText}`}>
              fcommerce-tracker.app/dashboard
            </div>
          </div>
        </div>

        {/* Screen content */}
        <div className="p-4" style={{ background: shellBg }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className={`text-xs font-bold mb-0.5 ${isDark ? "text-white" : "text-gray-800"}`}>Ayesha Fashion House</div>
              <div className={`text-[9px] ${colLabel}`}>March 2026 Overview</div>
            </div>
            <div className="bg-indigo-500/20 border border-indigo-500/30 rounded-lg px-2.5 py-1">
              <span className="text-[9px] font-bold text-indigo-400">+ New Order</span>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2 mb-4">
            {[
              { label:"Orders",  val:"248",   icon:"📦", grd:"from-indigo-500 to-violet-500" },
              { label:"Revenue", val:"৳1.2L", icon:"💰", grd:"from-teal-500 to-cyan-500"    },
              { label:"Pending", val:"32",    icon:"⏳", grd:"from-orange-500 to-amber-500" },
              { label:"Paid",    val:"201",   icon:"✅", grd:"from-green-500 to-emerald-500" },
            ].map((c) => (
              <div key={c.label} className="rounded-xl p-2.5" style={{ background: isDark ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.8)", border: isDark ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(99,102,241,0.1)" }}>
                <div className={`bg-gradient-to-br ${c.grd} w-7 h-7 rounded-lg flex items-center justify-center text-sm mb-2`}>{c.icon}</div>
                <div className={`font-bold text-sm ${isDark ? "text-white" : "text-gray-800"}`}>{c.val}</div>
                <div className={`text-[8px] mt-0.5 ${colLabel}`}>{c.label}</div>
              </div>
            ))}
          </div>

          <div className="flex items-end gap-1 h-12 mb-4 px-1">
            {[40,65,45,80,55,90,70,85,60,95,75,100].map((h,i) => (
              <div key={i} className="flex-1 rounded-t-sm" style={{ height:`${h}%`, background:`linear-gradient(to top, rgba(99,102,241,0.8), rgba(6,182,212,${0.4+(h/200)}))` }} />
            ))}
          </div>

          <div className="rounded-xl overflow-hidden" style={{ border: isDark ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(99,102,241,0.12)" }}>
            <div className="px-3 py-2 flex items-center justify-between" style={{ background:"linear-gradient(90deg,rgba(99,102,241,0.3),rgba(6,182,212,0.2))" }}>
              <span className="text-[10px] font-bold text-white">Recent Orders</span>
              <span className="text-[8px] text-indigo-300 font-semibold">View all →</span>
            </div>
            {[
              { name:"Fatema A.", ch:"FB", amt:"৳2,400", s:"Delivered", dot:"#10b981" },
              { name:"Rahul I.",  ch:"WA", amt:"৳1,800", s:"Pending",   dot:"#f59e0b" },
              { name:"Nadia H.",  ch:"IG", amt:"৳3,200", s:"Processing",dot:"#6366f1" },
              { name:"Karim M.",  ch:"FB", amt:"৳950",   s:"Delivered", dot:"#10b981" },
            ].map((row,i) => (
              <div key={i} className="flex items-center justify-between px-3 py-2 border-b last:border-0"
                style={{ borderColor: isDark ? "rgba(255,255,255,0.04)" : "rgba(99,102,241,0.06)", background: i%2===0 ? rowBg1 : rowBg2 }}>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold text-white" style={{ background:"linear-gradient(135deg,#6366f1,#8b5cf6)" }}>{row.name[0]}</div>
                  <div>
                    <div className={`text-[9px] font-semibold ${isDark ? "text-gray-200" : "text-gray-700"}`}>{row.name}</div>
                    <div className={`text-[7px] ${colLabel}`}>{row.ch}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-[9px] font-bold ${isDark ? "text-white" : "text-gray-800"}`}>{row.amt}</span>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background:row.dot }} />
                    <span className={`text-[7px] ${colLabel}`}>{row.s}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Keyboard */}
      <div className="rounded-b-2xl pt-2 pb-3 px-5" style={{ background: keyShell, boxShadow:"0 20px 60px rgba(0,0,0,0.3)" }}>
        {[10,10,9,8].map((cols,row) => (
          <div key={row} className="flex justify-center gap-1 mb-1">
            {Array.from({length:cols}).map((_,i) => (
              <div key={i} className="h-2.5 rounded-sm" style={{ width: i===0&&row===3?44:i===cols-1&&row===3?44:20, background: keyBg, border:`1px solid ${keyBorder}`, boxShadow:"0 1px 0 rgba(0,0,0,0.3)" }} />
            ))}
          </div>
        ))}
        <div className="flex justify-center gap-1 mt-1">
          <div className="w-4 h-2 rounded-sm" style={{ background:keyBg, border:`1px solid ${keyBorder}` }} />
          <div className="w-36 h-2 rounded-sm" style={{ background:`rgba(99,102,241,${isDark?"0.2":"0.15"})`, border:`1px solid ${keyBorder}` }} />
          <div className="w-4 h-2 rounded-sm" style={{ background:keyBg, border:`1px solid ${keyBorder}` }} />
        </div>
      </div>
      <div className="h-3 mx-8 rounded-full mt-1" style={{ background:"radial-gradient(ellipse at center, rgba(99,102,241,0.4) 0%, transparent 70%)" }} />
    </div>
  );
}
