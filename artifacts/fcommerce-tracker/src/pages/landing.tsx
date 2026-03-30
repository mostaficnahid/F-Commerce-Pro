import { Link } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Redirect } from "wouter";
import {
  Package2,
  BarChart3,
  FileText,
  Download,
  CheckCircle,
  ShoppingBag,
  MessageCircle,
  Instagram,
  Phone,
  ArrowRight,
  Star,
  TrendingUp,
  Shield,
  Zap,
  Users,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

export default function Landing() {
  const { user, isLoading } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  if (isLoading) return null;
  if (user) return <Redirect to="/dashboard" />;

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "features", label: "Features" },
    { id: "how-it-works", label: "Implementation" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen font-body bg-white overflow-x-hidden">

      {/* ── GRADIENT CORNER DECORATIONS ── */}
      <div className="fixed top-0 right-0 w-72 h-72 pointer-events-none z-0" aria-hidden>
        <svg viewBox="0 0 288 288" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M288 0 C288 120 240 200 120 288 L288 288 Z" fill="url(#grad-tr)" opacity="0.18" />
          <defs>
            <linearGradient id="grad-tr" x1="288" y1="0" x2="120" y2="288" gradientUnits="userSpaceOnUse">
              <stop stopColor="#6366f1" />
              <stop offset="0.5" stopColor="#06b6d4" />
              <stop offset="1" stopColor="#10b981" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="fixed bottom-0 left-0 w-56 h-56 pointer-events-none z-0" aria-hidden>
        <svg viewBox="0 0 224 224" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M0 224 C0 100 60 40 224 0 L0 0 Z" fill="url(#grad-bl)" opacity="0.10" />
          <defs>
            <linearGradient id="grad-bl" x1="0" y1="224" x2="224" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#6366f1" />
              <stop offset="1" stopColor="#10b981" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* ── NAVIGATION ── */}
      <header className="relative z-50 w-full bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 shrink-0">
              <div className="bg-gradient-to-br from-indigo-500 to-teal-500 p-1.5 rounded-lg shadow-md">
                <Package2 className="h-5 w-5 text-white" />
              </div>
              <span className="font-display font-bold text-base text-gray-900">
                F-Commerce <span className="text-indigo-600">Tracker</span>
                <span className="ml-1 text-[11px] bg-indigo-100 text-indigo-700 font-bold px-1.5 py-0.5 rounded-md align-middle">PRO</span>
              </span>
            </Link>

            {/* Desktop nav links */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setActiveSection(link.id)}
                  className={`text-sm font-semibold transition-colors relative pb-0.5 ${
                    activeSection === link.id
                      ? "text-indigo-600 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-indigo-600 after:rounded-full"
                      : "text-gray-500 hover:text-gray-900"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Auth buttons */}
            <div className="hidden md:flex items-center gap-3">
              <Link href="/login">
                <button className="flex items-center gap-1.5 px-4 py-2 text-sm font-bold text-gray-700 hover:text-indigo-600 transition-colors">
                  Sign In
                </button>
              </Link>
              <Link href="/register">
                <button className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all">
                  Get Started
                </button>
              </Link>
            </div>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2 text-gray-500 hover:text-gray-900"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-3">
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`} onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold text-gray-700 hover:text-indigo-600 py-1">{link.label}</a>
            ))}
            <div className="flex gap-3 pt-2">
              <Link href="/login"><button className="flex-1 py-2 text-sm font-bold border-2 border-gray-200 rounded-lg text-gray-700 hover:border-indigo-300 transition-colors">Sign In</button></Link>
              <Link href="/register"><button className="flex-1 py-2 text-sm font-bold bg-indigo-600 text-white rounded-lg">Get Started</button></Link>
            </div>
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <section id="home" className="relative z-10 min-h-[calc(100vh-64px)] flex items-center">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-6 items-center py-16 lg:py-0">

            {/* Left: Text content */}
            <div className="space-y-7">
              <div>
                <p className="text-sm font-bold text-indigo-500 uppercase tracking-widest mb-3">Bangladesh F-Commerce Solution</p>
                <h1 className="font-display font-extrabold text-[4.5rem] leading-none text-indigo-800 tracking-tight">FCT</h1>
                <h2 className="font-display font-bold text-2xl text-gray-800 mt-1 mb-4 tracking-tight">
                  F-Commerce Tracker Pro
                </h2>
                <p className="text-gray-500 text-base leading-relaxed max-w-md font-medium">
                  The complete order management platform for Bangladesh's Facebook, WhatsApp and Instagram sellers. Track orders, generate invoices, and manage payments — all in one place.
                </p>
              </div>

              {/* Feature pills */}
              <div className="flex flex-wrap gap-2">
                {["Order Tracking", "Invoice PDF", "bKash / Nagad", "CSV Export", "Multi-channel"].map((tag) => (
                  <span key={tag} className="text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex items-center gap-4">
                <Link href="/register">
                  <button className="flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-indigo-600 rounded-xl shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all">
                    Get Started Free
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </Link>
                <Link href="/login">
                  <button className="flex items-center gap-2 px-6 py-3 text-sm font-bold text-indigo-700 border-2 border-indigo-200 rounded-xl hover:border-indigo-400 hover:bg-indigo-50 transition-all">
                    View Demo
                  </button>
                </Link>
              </div>

              {/* Social proof */}
              <div className="flex items-center gap-6 pt-2">
                <div className="flex -space-x-2">
                  {["A", "R", "N", "K", "F"].map((l, i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold text-white shadow-sm"
                      style={{ background: ["#6366f1","#0891b2","#10b981","#8b5cf6","#f59e0b"][i] }}>
                      {l}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map((s) => <Star key={s} className="h-3.5 w-3.5 text-yellow-400 fill-yellow-400" />)}
                  </div>
                  <p className="text-xs font-semibold text-gray-500 mt-0.5">Trusted by 10,000+ BD sellers</p>
                </div>
              </div>
            </div>

            {/* Right: Isometric illustration */}
            <div className="relative flex items-center justify-center lg:justify-end">
              <DashboardIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* ── CHANNEL STRIP ── */}
      <section className="relative z-10 bg-gray-50 border-y border-gray-100 py-10">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-center text-xs font-bold text-gray-400 uppercase tracking-widest mb-7">All your sales channels in one dashboard</p>
          <div className="flex items-center justify-center gap-10 lg:gap-16 flex-wrap">
            {[
              { Icon: ShoppingBag, label: "Facebook", color: "text-blue-600 bg-blue-50" },
              { Icon: MessageCircle, label: "WhatsApp", color: "text-green-600 bg-green-50" },
              { Icon: Instagram, label: "Instagram", color: "text-pink-600 bg-pink-50" },
              { Icon: Phone, label: "Direct Call", color: "text-indigo-600 bg-indigo-50" },
            ].map(({ Icon, label, color }) => (
              <div key={label} className="flex items-center gap-2.5">
                <div className={`p-2.5 rounded-xl ${color}`}><Icon className="h-5 w-5" /></div>
                <span className="text-sm font-bold text-gray-600">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="relative z-10 py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-sm font-bold text-indigo-500 uppercase tracking-widest mb-3">Features</p>
            <h2 className="font-display font-bold text-3xl lg:text-4xl text-gray-900 tracking-tight">
              Everything you need to run your<br />F-Commerce business
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: ShoppingBag, title: "Order Management", desc: "Track every order — Pending, Processing, Delivered, Cancelled. Real-time status updates.", color: "indigo" },
              { icon: FileText, title: "Invoice Generation", desc: "Professional invoices with bKash/Nagad details. Print or download as PDF instantly.", color: "teal" },
              { icon: BarChart3, title: "Revenue Dashboard", desc: "Daily, weekly and monthly revenue in ৳ BDT. Full analytics for your shop.", color: "violet" },
              { icon: Download, title: "CSV Export", desc: "Export all order data to Excel-compatible CSV. Full data ownership.", color: "orange" },
              { icon: Shield, title: "Payment Tracking", desc: "bKash, Nagad, Cash on Delivery, Bank Transfer — every payment method supported.", color: "green" },
              { icon: Users, title: "Multi-channel", desc: "Know exactly which channel — Facebook, WhatsApp, Instagram — drives your orders.", color: "pink" },
            ].map((f) => {
              const colorMap: Record<string, { bg: string; text: string; ring: string }> = {
                indigo: { bg: "bg-indigo-50", text: "text-indigo-600", ring: "group-hover:ring-indigo-200" },
                teal:   { bg: "bg-teal-50",   text: "text-teal-600",   ring: "group-hover:ring-teal-200" },
                violet: { bg: "bg-violet-50", text: "text-violet-600", ring: "group-hover:ring-violet-200" },
                orange: { bg: "bg-orange-50", text: "text-orange-500", ring: "group-hover:ring-orange-200" },
                green:  { bg: "bg-green-50",  text: "text-green-600",  ring: "group-hover:ring-green-200" },
                pink:   { bg: "bg-pink-50",   text: "text-pink-600",   ring: "group-hover:ring-pink-200" },
              };
              const c = colorMap[f.color];
              return (
                <div key={f.title} className={`group bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 ring-1 ring-transparent ${c.ring}`}>
                  <div className={`${c.bg} w-12 h-12 rounded-xl flex items-center justify-center mb-4`}>
                    <f.icon className={`h-6 w-6 ${c.text}`} />
                  </div>
                  <h3 className="font-display font-bold text-base text-gray-900 mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-500 font-medium leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="relative z-10 py-24 bg-gradient-to-b from-indigo-50/60 to-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-sm font-bold text-indigo-500 uppercase tracking-widest mb-3">Implementation</p>
            <h2 className="font-display font-bold text-3xl lg:text-4xl text-gray-900 tracking-tight">Start in 3 simple steps</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Create Account", desc: "Register with your shop name, mobile number or social login. Free forever.", color: "bg-indigo-600" },
              { step: "02", title: "Add Your Orders", desc: "Enter orders from Facebook, WhatsApp or Instagram. Takes seconds.", color: "bg-teal-500" },
              { step: "03", title: "Track & Manage", desc: "Update delivery status, send invoices and track payments in one place.", color: "bg-violet-500" },
            ].map((s) => (
              <div key={s.step} className="text-center">
                <div className={`${s.color} text-white font-display font-bold text-xl w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg`}>{s.step}</div>
                <h3 className="font-display font-bold text-lg text-gray-900 mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500 font-medium leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="relative z-10 py-16 bg-white border-y border-gray-100">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-3 gap-8 text-center">
            {[
              { val: "10,000+", label: "Active Sellers", color: "text-indigo-600" },
              { val: "৳5 Crore+", label: "Revenue Tracked", color: "text-teal-600" },
              { val: "99.9%", label: "Uptime Guarantee", color: "text-violet-600" },
            ].map((s) => (
              <div key={s.label}>
                <div className={`font-display font-extrabold text-3xl lg:text-4xl ${s.color}`}>{s.val}</div>
                <div className="text-sm font-semibold text-gray-500 mt-2">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT / CTA ── */}
      <section id="contact" className="relative z-10 py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-sm font-bold text-indigo-500 uppercase tracking-widest mb-4">Contact</p>
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-gray-900 tracking-tight mb-5">
            Ready to grow your business?
          </h2>
          <p className="text-gray-500 font-medium mb-10 max-w-xl mx-auto leading-relaxed">
            Join thousands of Bangladesh F-Commerce sellers who manage their business smarter with F-Commerce Tracker Pro.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register">
              <button className="flex items-center gap-2 px-8 py-3.5 text-base font-bold text-white bg-indigo-600 rounded-xl shadow-xl shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all">
                Get Started — It's Free
                <ArrowRight className="h-4 w-4" />
              </button>
            </Link>
            <Link href="/login">
              <button className="flex items-center gap-2 px-8 py-3.5 text-base font-bold text-indigo-700 border-2 border-indigo-200 rounded-xl hover:border-indigo-400 hover:bg-indigo-50 transition-all">
                Sign In
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="relative z-10 bg-gray-50 border-t border-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-indigo-500 to-teal-500 p-1 rounded-md">
              <Package2 className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-bold text-gray-700">F-Commerce Tracker Pro</span>
          </div>
          <p className="text-xs text-gray-400 font-medium">© {new Date().getFullYear()} F-Commerce Tracker Pro. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/login" className="text-xs font-semibold text-gray-500 hover:text-indigo-600 transition-colors">Sign In</Link>
            <Link href="/register" className="text-xs font-semibold text-gray-500 hover:text-indigo-600 transition-colors">Register</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ── DASHBOARD ILLUSTRATION ── */
function DashboardIllustration() {
  return (
    <div className="relative w-full max-w-lg">
      {/* Floating glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-200/40 via-teal-100/30 to-transparent rounded-3xl blur-3xl scale-110" />

      {/* Laptop body */}
      <div className="relative">
        {/* Screen */}
        <div className="bg-gradient-to-br from-indigo-700 to-indigo-900 rounded-t-2xl p-3 shadow-2xl shadow-indigo-300/40">
          {/* Browser bar */}
          <div className="bg-white/10 rounded-lg px-3 py-1.5 flex items-center gap-2 mb-3">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
            </div>
            <div className="flex-1 bg-white/10 rounded-md text-[9px] text-white/50 px-2 py-0.5 text-center font-medium">
              fcommerce-tracker.app/dashboard
            </div>
          </div>

          {/* Dashboard content on screen */}
          <div className="bg-slate-50 rounded-xl p-3 min-h-[260px]">
            {/* Stat cards row */}
            <div className="grid grid-cols-4 gap-2 mb-3">
              {[
                { label: "Orders", val: "248", color: "bg-indigo-500" },
                { label: "Revenue", val: "৳1.2L", color: "bg-teal-500" },
                { label: "Pending", val: "32", color: "bg-orange-400" },
                { label: "Paid", val: "201", color: "bg-green-500" },
              ].map((c) => (
                <div key={c.label} className="bg-white rounded-lg p-2 shadow-sm text-center">
                  <div className={`${c.color} w-6 h-6 rounded-md mx-auto mb-1 flex items-center justify-center`}>
                    <div className="w-3 h-3 rounded-sm bg-white/80" />
                  </div>
                  <div className="font-bold text-xs text-gray-800">{c.val}</div>
                  <div className="text-[8px] text-gray-400 font-medium">{c.label}</div>
                </div>
              ))}
            </div>

            {/* Orders table */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="bg-indigo-600 px-3 py-1.5">
                <span className="text-[9px] font-bold text-white">Recent Orders</span>
              </div>
              {[
                { name: "Fatema A.", channel: "FB", amount: "৳2,400", status: "Delivered", dot: "bg-green-400" },
                { name: "Rahul I.", channel: "WA", amount: "৳1,800", status: "Pending", dot: "bg-orange-400" },
                { name: "Nadia H.", channel: "IG", amount: "৳3,200", status: "Processing", dot: "bg-blue-400" },
                { name: "Karim M.", channel: "FB", amount: "৳950", status: "Delivered", dot: "bg-green-400" },
              ].map((row, i) => (
                <div key={i} className="flex items-center justify-between px-3 py-1.5 border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
                  <div className="flex items-center gap-1.5">
                    <div className="w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center text-[8px] font-bold text-indigo-600">{row.name[0]}</div>
                    <div>
                      <div className="text-[9px] font-semibold text-gray-700">{row.name}</div>
                      <div className="text-[7px] text-gray-400">{row.channel}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] font-bold text-gray-700">{row.amount}</span>
                    <span className="flex items-center gap-0.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${row.dot}`} />
                      <span className="text-[7px] text-gray-500">{row.status}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Keyboard base */}
        <div className="bg-gradient-to-b from-gray-200 to-gray-300 rounded-b-2xl pt-2 pb-3 px-6 shadow-xl shadow-gray-300/60">
          {/* Keyboard rows */}
          {[10, 10, 9, 8].map((cols, row) => (
            <div key={row} className="flex justify-center gap-1 mb-1">
              {Array.from({ length: cols }).map((_, i) => (
                <div key={i} className={`h-2.5 rounded-sm bg-white/70 shadow-sm ${i === 0 && row === 3 ? "w-12" : i === cols - 1 && row === 3 ? "w-12" : "w-5"}`} />
              ))}
            </div>
          ))}
          {/* Spacebar row */}
          <div className="flex justify-center gap-1 mt-1">
            <div className="w-3 h-2 rounded-sm bg-white/60" />
            <div className="w-32 h-2 rounded-sm bg-white/70 shadow-sm" />
            <div className="w-3 h-2 rounded-sm bg-white/60" />
          </div>
        </div>

        {/* Laptop shadow */}
        <div className="h-2 bg-gradient-to-r from-transparent via-gray-400/30 to-transparent rounded-full mx-6 mt-1" />
      </div>

      {/* Floating cards */}
      <div className="absolute -top-6 -right-4 bg-white rounded-xl shadow-xl border border-gray-100 p-3 w-32 rotate-3 hover:rotate-0 transition-transform">
        <div className="flex items-center gap-2 mb-1.5">
          <div className="w-5 h-5 rounded-md bg-green-100 flex items-center justify-center">
            <CheckCircle className="h-3 w-3 text-green-600" />
          </div>
          <span className="text-[10px] font-bold text-gray-700">Invoice Sent</span>
        </div>
        <div className="text-[8px] text-gray-400 font-medium">INV-00248 · ৳2,400</div>
        <div className="mt-1.5 bg-green-100 rounded-md px-2 py-0.5 text-[8px] text-green-700 font-bold text-center">Paid ✓</div>
      </div>

      <div className="absolute -bottom-4 -left-6 bg-white rounded-xl shadow-xl border border-gray-100 p-3 w-36 -rotate-2 hover:rotate-0 transition-transform">
        <div className="flex items-center gap-2 mb-1.5">
          <div className="w-5 h-5 rounded-md bg-indigo-100 flex items-center justify-center">
            <TrendingUp className="h-3 w-3 text-indigo-600" />
          </div>
          <span className="text-[10px] font-bold text-gray-700">Revenue</span>
        </div>
        <div className="text-sm font-extrabold text-indigo-600">৳1,24,500</div>
        <div className="text-[8px] text-green-600 font-bold mt-0.5">↑ 18% this month</div>
      </div>

      <div className="absolute top-1/3 -right-10 bg-white rounded-xl shadow-xl border border-gray-100 p-3 w-28 rotate-6 hover:rotate-0 transition-transform">
        <div className="text-[9px] font-bold text-gray-600 mb-2">Source Split</div>
        <div className="space-y-1">
          {[{ label: "Facebook", w: "w-3/4", color: "bg-blue-500" }, { label: "WhatsApp", w: "w-1/2", color: "bg-green-500" }, { label: "Instagram", w: "w-1/3", color: "bg-pink-500" }].map((b) => (
            <div key={b.label} className="flex items-center gap-1.5">
              <div className={`h-1.5 ${b.w} ${b.color} rounded-full`} />
              <span className="text-[7px] text-gray-400">{b.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
