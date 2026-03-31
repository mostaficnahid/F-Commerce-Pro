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

export default function Landing() {
  const { user, isLoading } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (isLoading) return null;
  if (user) return <Redirect to="/dashboard" />;

  const parallaxY = scrollY * 0.25;

  return (
    <div className="min-h-screen font-body overflow-x-hidden bg-[#080c1a]">

      {/* ── NAV ── */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 lg:px-12 h-16"
        style={{ background: scrollY > 40 ? "rgba(8,12,26,0.92)" : "transparent", backdropFilter: scrollY > 40 ? "blur(20px)" : "none", borderBottom: scrollY > 40 ? "1px solid rgba(99,102,241,0.15)" : "none", transition: "all 0.4s ease" }}>
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="relative">
            <div className="absolute inset-0 bg-indigo-500/60 rounded-lg blur-md" />
            <div className="relative bg-gradient-to-br from-indigo-500 to-cyan-500 p-1.5 rounded-lg">
              <Package2 className="h-5 w-5 text-white" />
            </div>
          </div>
          <span className="font-display font-bold text-white text-base tracking-tight">
            F-Commerce <span className="text-indigo-400">Tracker</span>
            <span className="ml-1.5 text-[10px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-bold px-1.5 py-0.5 rounded-md align-middle">PRO</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {["Home","Features","Implementation","Contact"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="text-sm font-semibold text-gray-400 hover:text-white transition-colors hover:text-shadow">{l}</a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle variant="icon" />
          <Link href="/login">
            <button className="px-4 py-2 text-sm font-bold text-gray-300 hover:text-white transition-colors">Sign In</button>
          </Link>
          <Link href="/register">
            <button className="relative overflow-hidden px-5 py-2.5 text-sm font-bold text-white rounded-xl transition-all hover:-translate-y-0.5 group"
              style={{ background: "linear-gradient(135deg,#6366f1,#06b6d4)" }}>
              <span className="relative z-10">Get Started Free</span>
              <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors" />
            </button>
          </Link>
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-gray-300 hover:text-white">
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {menuOpen && (
        <div className="fixed top-16 left-0 right-0 z-40 bg-[#0f1429]/95 backdrop-blur-xl border-b border-indigo-500/20 px-6 py-5 space-y-4">
          {["Home","Features","Implementation","Contact"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="block text-sm font-semibold text-gray-300 hover:text-white">{l}</a>
          ))}
          <div className="flex gap-3 pt-2">
            <Link href="/login"><button className="flex-1 py-2.5 text-sm font-bold border border-indigo-500/30 rounded-xl text-indigo-300">Sign In</button></Link>
            <Link href="/register"><button className="flex-1 py-2.5 text-sm font-bold text-white rounded-xl" style={{ background: "linear-gradient(135deg,#6366f1,#06b6d4)" }}>Get Started</button></Link>
          </div>
        </div>
      )}

      {/* ── HERO ── */}
      <section id="home" ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">

        {/* Animated gradient background */}
        <div className="absolute inset-0 animate-gradient"
          style={{ background: "linear-gradient(135deg,#080c1a,#0f1a3a,#0c1f3f,#080c1a)", backgroundSize: "400% 400%" }} />

        {/* Dot grid */}
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: "radial-gradient(circle, rgba(99,102,241,0.6) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

        {/* Animated orbs */}
        <div className="absolute top-20 left-1/4 w-80 h-80 rounded-full animate-orb-a pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)", filter: "blur(40px)" }} />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 rounded-full animate-orb-b pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(6,182,212,0.2) 0%, transparent 70%)", filter: "blur(50px)" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none animate-orb-c"
          style={{ background: "radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)", filter: "blur(60px)" }} />

        {/* Spinning ring */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-indigo-500/8 animate-spin-slow pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-cyan-500/6 animate-spin-slow pointer-events-none" style={{ animationDirection: "reverse", animationDuration: "30s" }} />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full pt-24 pb-16">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* ── LEFT: Text ── */}
            <div className="space-y-8 animate-slide-up">
              <div className="inline-flex items-center gap-2 border border-indigo-500/30 rounded-full px-4 py-1.5 bg-indigo-500/10">
                <Sparkles className="h-3.5 w-3.5 text-indigo-400 animate-pulse" />
                <span className="text-xs font-bold text-indigo-300 tracking-wide">Bangladesh's #1 F-Commerce Platform</span>
              </div>

              <div>
                <div className="font-display font-extrabold text-[5.5rem] leading-none tracking-tighter mb-2">
                  <span className="text-gradient-animated">FCT</span>
                </div>
                <h1 className="font-display font-bold text-3xl lg:text-4xl text-white tracking-tight leading-tight">
                  F-Commerce<br />
                  <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg,#818cf8,#06b6d4)" }}>
                    Tracker Pro
                  </span>
                </h1>
              </div>

              <p className="text-gray-400 text-base leading-relaxed max-w-md font-medium">
                The complete order management platform for Bangladesh's Facebook, WhatsApp &amp; Instagram sellers. Track orders, generate invoices, manage bKash/Nagad payments — all in one powerful dashboard.
              </p>

              {/* Pill tags */}
              <div className="flex flex-wrap gap-2">
                {["Order Tracking","Invoice PDF","bKash · Nagad","CSV Export","Multi-channel","Revenue Analytics"].map((t) => (
                  <span key={t} className="text-xs font-bold text-indigo-300 bg-indigo-500/10 border border-indigo-500/25 px-3 py-1 rounded-full hover:bg-indigo-500/20 transition-colors cursor-default">{t}</span>
                ))}
              </div>

              {/* CTA */}
              <div className="flex flex-wrap items-center gap-4">
                <Link href="/register">
                  <button className="relative overflow-hidden flex items-center gap-2 px-7 py-3.5 text-base font-bold text-white rounded-2xl shadow-2xl group transition-all hover:-translate-y-1"
                    style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6,#06b6d4)", boxShadow: "0 0 30px rgba(99,102,241,0.4), 0 4px 20px rgba(0,0,0,0.4)" }}>
                    <span className="relative z-10">Get Started Free</span>
                    <ArrowRight className="h-4 w-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                    <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors" />
                  </button>
                </Link>
                <Link href="/login">
                  <button className="flex items-center gap-2 px-7 py-3.5 text-base font-bold text-gray-300 rounded-2xl border border-gray-600/50 hover:border-indigo-500/50 hover:text-white hover:bg-indigo-500/10 transition-all">
                    View Demo
                  </button>
                </Link>
              </div>

              {/* Social proof */}
              <div className="flex items-center gap-5 pt-1">
                <div className="flex -space-x-2">
                  {["A","R","N","K","F"].map((l,i) => (
                    <div key={i} className="w-9 h-9 rounded-full border-2 border-[#080c1a] flex items-center justify-center text-xs font-bold text-white shadow-lg"
                      style={{ background: ["linear-gradient(135deg,#6366f1,#8b5cf6)","linear-gradient(135deg,#0891b2,#06b6d4)","linear-gradient(135deg,#10b981,#34d399)","linear-gradient(135deg,#8b5cf6,#ec4899)","linear-gradient(135deg,#f59e0b,#ef4444)"][i] }}>
                      {l}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-0.5">
                    {[1,2,3,4,5].map((s) => <Star key={s} className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />)}
                  </div>
                  <p className="text-xs font-semibold text-gray-500 mt-0.5">Trusted by 10,000+ BD sellers</p>
                </div>
              </div>
            </div>

            {/* ── RIGHT: 3D Dashboard Illustration ── */}
            <div className="relative flex justify-center lg:justify-end" style={{ perspective: "1200px" }}>
              <div className="animate-float-slow relative" style={{ transformStyle: "preserve-3d" }}>
                {/* Glow under laptop */}
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-16 blur-2xl rounded-full"
                  style={{ background: "linear-gradient(90deg, rgba(99,102,241,0.6), rgba(6,182,212,0.4))" }} />

                {/* The 3D laptop */}
                <Laptop3D />

                {/* Floating card A — invoice */}
                <div className="absolute -top-10 -right-8 animate-float-a">
                  <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-3.5 w-44 shadow-2xl"
                    style={{ boxShadow: "0 8px 32px rgba(99,102,241,0.3), inset 0 1px 0 rgba(255,255,255,0.1)" }}>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg,#10b981,#34d399)" }}>
                        <CheckCircle className="h-3.5 w-3.5 text-white" />
                      </div>
                      <span className="text-[11px] font-bold text-white">Invoice Sent</span>
                    </div>
                    <div className="text-[9px] text-gray-400 mb-2">INV-00248 · Fatema Akter</div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-green-400">৳2,400</span>
                      <span className="text-[9px] bg-green-500/20 text-green-400 border border-green-500/30 px-2 py-0.5 rounded-full font-bold">Paid ✓</span>
                    </div>
                  </div>
                </div>

                {/* Floating card B — revenue */}
                <div className="absolute -bottom-6 -left-12 animate-float-b">
                  <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-3.5 w-44 shadow-2xl"
                    style={{ boxShadow: "0 8px 32px rgba(6,182,212,0.3), inset 0 1px 0 rgba(255,255,255,0.1)" }}>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)" }}>
                        <TrendingUp className="h-3.5 w-3.5 text-white" />
                      </div>
                      <span className="text-[11px] font-bold text-white">Revenue</span>
                    </div>
                    <div className="font-display font-extrabold text-xl text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg,#818cf8,#06b6d4)" }}>৳1,24,500</div>
                    <div className="text-[9px] text-green-400 font-bold mt-1">↑ 18.4% this month</div>
                    <div className="mt-2 h-1 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full rounded-full animate-gradient" style={{ width: "72%", background: "linear-gradient(90deg,#6366f1,#06b6d4)", backgroundSize: "200% 100%" }} />
                    </div>
                  </div>
                </div>

                {/* Floating card C — source split */}
                <div className="absolute top-1/3 -right-16 animate-float-c">
                  <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-3.5 w-36 shadow-2xl"
                    style={{ boxShadow: "0 8px 32px rgba(139,92,246,0.3), inset 0 1px 0 rgba(255,255,255,0.1)" }}>
                    <div className="text-[10px] font-bold text-white mb-2.5">Source Split</div>
                    {[
                      { label: "Facebook", pct: 72, color: "linear-gradient(90deg,#3b82f6,#2563eb)" },
                      { label: "WhatsApp", pct: 48, color: "linear-gradient(90deg,#10b981,#059669)" },
                      { label: "Instagram", pct: 33, color: "linear-gradient(90deg,#ec4899,#d946ef)" },
                    ].map((b) => (
                      <div key={b.label} className="mb-2">
                        <div className="flex justify-between mb-0.5">
                          <span className="text-[8px] text-gray-400">{b.label}</span>
                          <span className="text-[8px] text-gray-300 font-bold">{b.pct}%</span>
                        </div>
                        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${b.pct}%`, background: b.color }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent, #080c1a)" }} />
      </section>

      {/* ── CHANNELS STRIP ── */}
      <section className="relative bg-[#0b1020] border-y border-indigo-500/10 py-12">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-center text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-8">All your sales channels unified</p>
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
                <span className="text-xs font-bold text-gray-500 group-hover:text-gray-300 transition-colors">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="relative py-28 bg-[#080c1a] overflow-hidden">
        {/* Background grid */}
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle, rgba(99,102,241,0.5) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 border border-indigo-500/30 rounded-full px-4 py-1.5 bg-indigo-500/10 mb-5">
              <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
              <span className="text-xs font-bold text-indigo-300 tracking-wide">Platform Features</span>
            </div>
            <h2 className="font-display font-bold text-3xl lg:text-5xl text-white tracking-tight mb-4">
              Everything your shop needs
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto font-medium">One dashboard to run your entire F-Commerce operation</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: ShoppingBag, title: "Order Management", desc: "Track every order — Pending, Processing, Delivered, Cancelled with real-time status updates.", grd: "from-indigo-500 to-violet-500" },
              { icon: FileText, title: "Invoice Generation", desc: "Professional invoices with bKash/Nagad details. Print or download as vector PDF instantly.", grd: "from-cyan-500 to-teal-500" },
              { icon: BarChart3, title: "Revenue Dashboard", desc: "Daily, weekly and monthly revenue analytics in ৳ BDT. Full shop performance overview.", grd: "from-violet-500 to-purple-600" },
              { icon: Download, title: "CSV Export", desc: "Export all order data to Excel-compatible CSV. Your data, always in your hands.", grd: "from-orange-500 to-amber-500" },
              { icon: Shield, title: "Payment Tracking", desc: "bKash, Nagad, Cash on Delivery, Bank Transfer — every payment method tracked.", grd: "from-green-500 to-emerald-500" },
              { icon: Users, title: "Multi-channel", desc: "See which channel drives the most orders. Facebook, WhatsApp, Instagram, Direct.", grd: "from-pink-500 to-rose-500" },
            ].map((f) => (
              <div key={f.title} className="card-3d group relative rounded-2xl p-6 cursor-default"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", backdropFilter: "blur(10px)" }}>
                {/* Glow on hover */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                  style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.07), rgba(6,182,212,0.05))" }} />
                <div className={`relative bg-gradient-to-br ${f.grd} w-12 h-12 rounded-xl flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <f.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="relative font-display font-bold text-base text-white mb-2">{f.title}</h3>
                <p className="relative text-sm text-gray-500 font-medium leading-relaxed">{f.desc}</p>
                <div className="absolute bottom-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `linear-gradient(90deg, transparent, rgba(99,102,241,0.5), transparent)` }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-20 bg-[#0b1020] border-y border-indigo-500/10 relative overflow-hidden">
        <div className="absolute inset-0 animate-orb-a pointer-events-none"
          style={{ background: "radial-gradient(ellipse at center, rgba(99,102,241,0.08) 0%, transparent 70%)" }} />
        <div className="relative max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-3 gap-8 text-center">
            {[
              { val: "10,000+", label: "Active Sellers", grd: "from-indigo-400 to-violet-400" },
              { val: "৳5 Crore+", label: "Revenue Tracked", grd: "from-cyan-400 to-teal-400" },
              { val: "99.9%", label: "Platform Uptime", grd: "from-green-400 to-emerald-400" },
            ].map((s) => (
              <div key={s.label}>
                <div className={`font-display font-extrabold text-3xl lg:text-5xl text-transparent bg-clip-text bg-gradient-to-r ${s.grd} mb-2`}>{s.val}</div>
                <div className="text-sm font-semibold text-gray-500">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="implementation" className="py-28 bg-[#080c1a] relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg,transparent,rgba(99,102,241,0.4),transparent)" }} />
        <div className="relative max-w-5xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-3">Implementation</p>
            <h2 className="font-display font-bold text-3xl lg:text-5xl text-white tracking-tight">Get running in 3 steps</h2>
          </div>

          <div className="relative grid md:grid-cols-3 gap-8">
            {/* Connector lines */}
            <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-px"
              style={{ background: "linear-gradient(90deg,rgba(99,102,241,0.5),rgba(6,182,212,0.5))" }} />

            {[
              { step: "01", title: "Create Account", desc: "Register with your shop name. Use username/password, Google, Facebook, or mobile OTP. Free.", grd: "from-indigo-500 to-violet-500", delay: "0s" },
              { step: "02", title: "Add Your Orders", desc: "Enter orders from Facebook, WhatsApp, or Instagram. Assign payment method and source channel.", grd: "from-cyan-500 to-teal-500", delay: "0.15s" },
              { step: "03", title: "Track & Invoice", desc: "Update delivery status, generate professional PDF invoices, export CSV, monitor revenue.", grd: "from-violet-500 to-pink-500", delay: "0.3s" },
            ].map((s) => (
              <div key={s.step} className="text-center group" style={{ animationDelay: s.delay }}>
                <div className={`relative bg-gradient-to-br ${s.grd} w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl group-hover:-translate-y-2 group-hover:shadow-indigo-500/30 transition-all duration-400 animate-glow`}>
                  <span className="font-display font-bold text-2xl text-white">{s.step}</span>
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: "linear-gradient(135deg,rgba(255,255,255,0.2),transparent)" }} />
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-3">{s.title}</h3>
                <p className="text-sm text-gray-500 font-medium leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 bg-[#0b1020] relative">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <h2 className="font-display font-bold text-3xl lg:text-4xl text-white tracking-tight mb-3">Sellers love it</h2>
            <p className="text-gray-500 font-medium text-sm">Real feedback from real Bangladesh F-Commerce businesses</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Ayesha Rahman", shop: "Ayesha Fashion House", text: "This tool completely transformed how I manage orders. Everything is in one place and the invoices look so professional!", stars: 5, grd: "from-indigo-500/20 to-violet-500/10" },
              { name: "Karim Hossain", shop: "BD Electronics Corner", text: "The bKash/Nagad tracking is exactly what I needed. My customers love receiving proper PDF invoices.", stars: 5, grd: "from-cyan-500/20 to-teal-500/10" },
              { name: "Nusrat Jahan", shop: "Nusrat's Boutique", text: "CSV export makes my monthly accounting so easy. I can track which channel brings the most orders!", stars: 5, grd: "from-violet-500/20 to-pink-500/10" },
            ].map((t) => (
              <div key={t.name} className="card-3d rounded-2xl p-6 relative overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${t.grd.split(" ")[0].replace("from-","rgba(99,102,241,0.05)")}, rgba(6,182,212,0.03))`, border: "1px solid rgba(255,255,255,0.06)" }}>
                <div className={`absolute inset-0 bg-gradient-to-br ${t.grd} opacity-40`} />
                <div className="relative">
                  <div className="flex gap-0.5 mb-4">
                    {Array.from({length:t.stars}).map((_,i) => <Star key={i} className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />)}
                  </div>
                  <p className="text-gray-300 text-sm font-medium leading-relaxed mb-5">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm text-white"
                      style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)" }}>{t.name[0]}</div>
                    <div>
                      <div className="font-bold text-sm text-white">{t.name}</div>
                      <div className="text-[10px] text-gray-500">{t.shop}</div>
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
        {/* Animated CTA background */}
        <div className="absolute inset-0 animate-gradient"
          style={{ background: "linear-gradient(135deg,#1e1b4b,#0f172a,#164e63,#0f172a,#1e1b4b)", backgroundSize: "400% 400%" }} />
        <div className="absolute inset-0 opacity-30"
          style={{ backgroundImage: "radial-gradient(circle, rgba(99,102,241,0.4) 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg,transparent,rgba(99,102,241,0.5),transparent)" }} />

        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 border border-indigo-500/40 rounded-full px-4 py-1.5 bg-indigo-500/15 mb-8">
            <Zap className="h-3.5 w-3.5 text-yellow-400 animate-pulse" />
            <span className="text-xs font-bold text-indigo-300">100% Free to Start</span>
          </div>
          <h2 className="font-display font-bold text-4xl lg:text-5xl text-white tracking-tight mb-6">
            Grow your F-Commerce<br />
            <span className="text-gradient-animated">business today</span>
          </h2>
          <p className="text-gray-400 font-medium mb-10 max-w-xl mx-auto leading-relaxed">
            Join 10,000+ Bangladesh sellers who manage smarter with F-Commerce Tracker Pro. No credit card required.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register">
              <button className="relative overflow-hidden flex items-center gap-2 px-9 py-4 text-base font-bold text-white rounded-2xl group transition-all hover:-translate-y-1"
                style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6,#06b6d4)", boxShadow: "0 0 40px rgba(99,102,241,0.5), 0 8px 30px rgba(0,0,0,0.4)" }}>
                <span className="relative z-10">Get Started Free</span>
                <ArrowRight className="h-4 w-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors" />
              </button>
            </Link>
            <Link href="/login">
              <button className="flex items-center gap-2 px-9 py-4 text-base font-bold text-gray-300 rounded-2xl border border-gray-600/50 hover:border-indigo-500/50 hover:text-white hover:bg-white/5 transition-all">
                Sign In
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#050810] border-t border-white/5 py-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="bg-gradient-to-br from-indigo-500 to-cyan-500 p-1.5 rounded-lg">
              <Package2 className="h-4 w-4 text-white" />
            </div>
            <span className="font-display font-bold text-white text-sm">F-Commerce Tracker <span className="text-indigo-400">PRO</span></span>
          </div>
          <p className="text-xs text-gray-600 font-medium">© {new Date().getFullYear()} F-Commerce Tracker Pro. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/login" className="text-xs font-semibold text-gray-600 hover:text-indigo-400 transition-colors">Sign In</Link>
            <Link href="/register" className="text-xs font-semibold text-gray-600 hover:text-indigo-400 transition-colors">Register</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ── 3D LAPTOP COMPONENT ── */
function Laptop3D() {
  return (
    <div className="relative" style={{ transform: "perspective(1200px) rotateX(8deg) rotateY(-12deg)", transformStyle: "preserve-3d" }}>
      {/* Screen bezel */}
      <div className="relative rounded-t-2xl shadow-2xl overflow-hidden animate-glow"
        style={{
          background: "linear-gradient(145deg,#1e2040,#131629)",
          border: "2px solid rgba(99,102,241,0.3)",
          boxShadow: "0 0 0 1px rgba(255,255,255,0.05), 0 30px 80px rgba(0,0,0,0.8), 0 0 60px rgba(99,102,241,0.2)",
          minWidth: 420,
        }}>
        {/* Browser chrome */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/5"
          style={{ background: "rgba(255,255,255,0.04)" }}>
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <div className="w-3 h-3 rounded-full bg-green-500/70" />
          </div>
          <div className="flex-1 mx-3">
            <div className="bg-white/6 rounded-md text-[9px] text-gray-500 px-3 py-1 text-center font-mono">
              fcommerce-tracker.app/dashboard
            </div>
          </div>
        </div>

        {/* Dashboard UI */}
        <div className="p-4" style={{ background: "linear-gradient(160deg,#0d1117,#111827)" }}>
          {/* Header row */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-xs font-bold text-white mb-0.5">Ayesha Fashion House</div>
              <div className="text-[9px] text-gray-500">March 2026 Overview</div>
            </div>
            <div className="bg-indigo-500/20 border border-indigo-500/30 rounded-lg px-2.5 py-1">
              <span className="text-[9px] font-bold text-indigo-400">+ New Order</span>
            </div>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-4 gap-2 mb-4">
            {[
              { label: "Orders", val: "248", icon: "📦", grd: "from-indigo-500 to-violet-500" },
              { label: "Revenue", val: "৳1.2L", icon: "💰", grd: "from-teal-500 to-cyan-500" },
              { label: "Pending", val: "32", icon: "⏳", grd: "from-orange-500 to-amber-500" },
              { label: "Paid", val: "201", icon: "✅", grd: "from-green-500 to-emerald-500" },
            ].map((c) => (
              <div key={c.label} className="rounded-xl p-2.5" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <div className={`bg-gradient-to-br ${c.grd} w-7 h-7 rounded-lg flex items-center justify-center text-sm mb-2`}>{c.icon}</div>
                <div className="font-bold text-sm text-white">{c.val}</div>
                <div className="text-[8px] text-gray-500 mt-0.5">{c.label}</div>
              </div>
            ))}
          </div>

          {/* Mini chart bars */}
          <div className="flex items-end gap-1 h-12 mb-4 px-1">
            {[40,65,45,80,55,90,70,85,60,95,75,100].map((h, i) => (
              <div key={i} className="flex-1 rounded-t-sm transition-all"
                style={{
                  height: `${h}%`,
                  background: `linear-gradient(to top, rgba(99,102,241,0.8), rgba(6,182,212,${0.4 + (h/200)}))`,
                  animationDelay: `${i * 0.05}s`,
                }} />
            ))}
          </div>

          {/* Orders table */}
          <div className="rounded-xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
            <div className="px-3 py-2 flex items-center justify-between"
              style={{ background: "linear-gradient(90deg,rgba(99,102,241,0.3),rgba(6,182,212,0.2))" }}>
              <span className="text-[10px] font-bold text-white">Recent Orders</span>
              <span className="text-[8px] text-indigo-300 font-semibold">View all →</span>
            </div>
            {[
              { name: "Fatema A.", ch: "FB", amt: "৳2,400", s: "Delivered", dot: "#10b981" },
              { name: "Rahul I.", ch: "WA", amt: "৳1,800", s: "Pending", dot: "#f59e0b" },
              { name: "Nadia H.", ch: "IG", amt: "৳3,200", s: "Processing", dot: "#6366f1" },
              { name: "Karim M.", ch: "FB", amt: "৳950", s: "Delivered", dot: "#10b981" },
            ].map((row, i) => (
              <div key={i} className="flex items-center justify-between px-3 py-2 border-b last:border-0"
                style={{ borderColor: "rgba(255,255,255,0.04)", background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)" }}>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold text-white"
                    style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)" }}>{row.name[0]}</div>
                  <div>
                    <div className="text-[9px] font-semibold text-gray-200">{row.name}</div>
                    <div className="text-[7px] text-gray-600">{row.ch}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-bold text-white">{row.amt}</span>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: row.dot }} />
                    <span className="text-[7px] text-gray-500">{row.s}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Keyboard */}
      <div className="rounded-b-2xl pt-2 pb-3 px-5"
        style={{ background: "linear-gradient(180deg,#252840,#1a1c2e)", boxShadow: "0 20px 60px rgba(0,0,0,0.6)" }}>
        {[10,10,9,8].map((cols, row) => (
          <div key={row} className="flex justify-center gap-1 mb-1">
            {Array.from({length:cols}).map((_,i) => (
              <div key={i} className="h-2.5 rounded-sm"
                style={{
                  width: i === 0 && row === 3 ? 44 : i === cols-1 && row === 3 ? 44 : 20,
                  background: "rgba(99,102,241,0.15)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  boxShadow: "0 1px 0 rgba(0,0,0,0.5)",
                }} />
            ))}
          </div>
        ))}
        <div className="flex justify-center gap-1 mt-1">
          <div className="w-4 h-2 rounded-sm" style={{ background: "rgba(99,102,241,0.1)", border: "1px solid rgba(255,255,255,0.04)" }} />
          <div className="w-36 h-2 rounded-sm" style={{ background: "rgba(99,102,241,0.2)", border: "1px solid rgba(255,255,255,0.08)" }} />
          <div className="w-4 h-2 rounded-sm" style={{ background: "rgba(99,102,241,0.1)", border: "1px solid rgba(255,255,255,0.04)" }} />
        </div>
      </div>

      {/* Laptop shadow */}
      <div className="h-3 mx-8 rounded-full mt-1"
        style={{ background: "radial-gradient(ellipse at center, rgba(99,102,241,0.4) 0%, transparent 70%)" }} />
    </div>
  );
}
