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
} from "lucide-react";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export default function Landing() {
  const { user, isLoading } = useAuth();

  if (isLoading) return null;
  if (user) return <Redirect to="/dashboard" />;

  return (
    <div className="min-h-screen bg-white font-body">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2.5">
              <div className="bg-primary p-1.5 rounded-lg">
                <Package2 className="h-5 w-5 text-white" />
              </div>
              <span className="font-display font-bold text-lg text-foreground tracking-tight">
                F-Commerce Tracker
                <span className="text-primary ml-1 text-sm font-semibold align-super">PRO</span>
              </span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors">Features</a>
              <a href="#how-it-works" className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors">How It Works</a>
              <a href="#pricing" className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
            </nav>
            <div className="flex items-center gap-3">
              <Link href="/login">
                <button className="px-4 py-2 text-sm font-bold text-primary border-2 border-primary rounded-xl hover:bg-primary/5 transition-colors">
                  Log in
                </button>
              </Link>
              <Link href="/register">
                <button className="px-4 py-2 text-sm font-bold text-white bg-primary rounded-xl hover:bg-primary/90 shadow-md shadow-primary/25 transition-all hover:-translate-y-0.5">
                  Get Started Free
                </button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/80 via-white to-white pt-16 pb-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-100/60 via-transparent to-transparent" />
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
          <div className="absolute top-10 right-20 w-72 h-72 bg-indigo-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-40 w-48 h-48 bg-teal-400 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-8">
              <Zap className="h-3.5 w-3.5 text-primary" />
              <span className="text-sm font-bold text-primary">বাংলাদেশের #১ F-Commerce টুল</span>
            </div>

            <h1 className="font-display font-bold text-5xl md:text-6xl lg:text-7xl text-foreground tracking-tight leading-[1.1] mb-6">
              আপনার F-Commerce{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-teal-500">
                ব্যবসা পরিচালনা করুন
              </span>{" "}
              সহজে
            </h1>

            <p className="text-xl text-muted-foreground font-medium leading-relaxed mb-10 max-w-2xl mx-auto">
              Facebook, WhatsApp এবং Instagram-এ বিক্রয় ট্র্যাক করুন। 
              অর্ডার ম্যানেজমেন্ট, ইনভয়েস জেনারেশন, এবং পেমেন্ট ট্র্যাকিং — সব এক জায়গায়।
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Link href="/register">
                <button className="flex items-center gap-2 px-8 py-4 text-lg font-bold text-white bg-primary rounded-2xl hover:bg-primary/90 shadow-xl shadow-primary/30 transition-all hover:-translate-y-1 hover:shadow-2xl">
                  বিনামূল্যে শুরু করুন
                  <ArrowRight className="h-5 w-5" />
                </button>
              </Link>
              <Link href="/login">
                <button className="flex items-center gap-2 px-8 py-4 text-lg font-bold text-foreground border-2 border-gray-200 bg-white rounded-2xl hover:border-primary/30 hover:bg-primary/5 transition-all">
                  লগইন করুন
                </button>
              </Link>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto">
              {[
                { val: "১০,০০০+", label: "Active Sellers" },
                { val: "৳৫ কোটি+", label: "Revenue Tracked" },
                { val: "৯৯.৯%", label: "Uptime" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="font-display font-bold text-2xl text-primary">{s.val}</div>
                  <div className="text-xs font-semibold text-muted-foreground mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Dashboard mockup */}
          <div className="mt-20 relative max-w-5xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10 pointer-events-none h-full bottom-0" style={{ background: "linear-gradient(to top, white 5%, transparent 40%)" }} />
            <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
              <div className="bg-gray-50 border-b border-gray-100 px-4 py-3 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 text-center">
                  <div className="bg-white rounded-lg px-4 py-1 inline-block text-xs text-gray-400 border border-gray-200">
                    fcommerce-tracker.app/dashboard
                  </div>
                </div>
              </div>
              <div className="p-6 bg-slate-50">
                <div className="grid grid-cols-4 gap-4 mb-6">
                  {[
                    { label: "Total Orders", val: "248", icon: ShoppingBag, color: "bg-indigo-500" },
                    { label: "Revenue", val: "৳1,24,500", icon: TrendingUp, color: "bg-teal-500" },
                    { label: "Pending", val: "32", icon: Package2, color: "bg-orange-400" },
                    { label: "Delivered", val: "201", icon: CheckCircle, color: "bg-green-500" },
                  ].map((card) => (
                    <div key={card.label} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                      <div className={`${card.color} p-2 rounded-xl w-fit mb-3`}>
                        <card.icon className="h-4 w-4 text-white" />
                      </div>
                      <div className="font-display font-bold text-lg text-foreground">{card.val}</div>
                      <div className="text-xs text-muted-foreground font-medium mt-0.5">{card.label}</div>
                    </div>
                  ))}
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <div className="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
                    <span className="font-bold text-sm text-foreground">Recent Orders</span>
                    <span className="text-xs text-primary font-semibold">View all →</span>
                  </div>
                  {[
                    { id: "#INV-1021", name: "Fatema Akter", channel: "Facebook", amount: "৳2,400", status: "Delivered", statusColor: "text-green-600 bg-green-50" },
                    { id: "#INV-1022", name: "Rahul Islam", channel: "WhatsApp", amount: "৳1,800", status: "Pending", statusColor: "text-orange-600 bg-orange-50" },
                    { id: "#INV-1023", name: "Nadia Hossain", channel: "Instagram", amount: "৳3,200", status: "Processing", statusColor: "text-blue-600 bg-blue-50" },
                  ].map((order) => (
                    <div key={order.id} className="px-4 py-3 flex items-center justify-between border-b border-gray-50 last:border-0">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-xs font-bold text-primary">
                          {order.name[0]}
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-foreground">{order.name}</div>
                          <div className="text-xs text-muted-foreground">{order.id} · {order.channel}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-sm text-foreground">{order.amount}</span>
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${order.statusColor}`}>{order.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Channel logos */}
      <section className="py-12 bg-gray-50 border-y border-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-8">সব চ্যানেলের অর্ডার এক জায়গায়</p>
          <div className="flex items-center justify-center gap-12 flex-wrap">
            {[
              { Icon: ShoppingBag, label: "Facebook", color: "text-blue-600 bg-blue-50" },
              { Icon: MessageCircle, label: "WhatsApp", color: "text-green-600 bg-green-50" },
              { Icon: Instagram, label: "Instagram", color: "text-pink-600 bg-pink-50" },
              { Icon: Phone, label: "Direct Call", color: "text-indigo-600 bg-indigo-50" },
            ].map(({ Icon, label, color }) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <div className={`p-3 rounded-2xl ${color}`}>
                  <Icon className="h-7 w-7" />
                </div>
                <span className="text-sm font-bold text-muted-foreground">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-teal-50 border border-teal-200 rounded-full px-4 py-1.5 mb-5">
              <Star className="h-3.5 w-3.5 text-teal-600" />
              <span className="text-sm font-bold text-teal-700">পূর্ণাঙ্গ ফিচারসমূহ</span>
            </div>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground tracking-tight mb-5">
              আপনার ব্যবসার জন্য{" "}
              <span className="text-primary">সব কিছু</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-medium">
              F-Commerce ব্যবসা পরিচালনার জন্য প্রয়োজনীয় সকল টুল একটি প্ল্যাটফর্মে
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: ShoppingBag,
                title: "অর্ডার ম্যানেজমেন্ট",
                desc: "সমস্ত অর্ডার ট্র্যাক করুন — Pending, Processing, Delivered, Cancelled। রিয়েল-টাইম স্ট্যাটাস আপডেট।",
                color: "bg-indigo-500",
                bg: "bg-indigo-50",
              },
              {
                icon: FileText,
                title: "ইনভয়েস জেনারেশন",
                desc: "প্রফেশনাল ইনভয়েস তৈরি করুন। প্রিন্ট করুন বা PDF ডাউনলোড করুন। bKash/Nagad পেমেন্ট তথ্য সহ।",
                color: "bg-teal-500",
                bg: "bg-teal-50",
              },
              {
                icon: BarChart3,
                title: "রেভিনিউ ড্যাশবোর্ড",
                desc: "দৈনিক, সাপ্তাহিক ও মাসিক আয়ের হিসাব। ৳ BDT-তে সম্পূর্ণ বাংলাদেশ কারেন্সি সাপোর্ট।",
                color: "bg-violet-500",
                bg: "bg-violet-50",
              },
              {
                icon: Download,
                title: "CSV এক্সপোর্ট",
                desc: "সমস্ত অর্ডার ডেটা CSV ফর্ম্যাটে এক্সপোর্ট করুন। Excel-এ সহজেই খুলুন এবং বিশ্লেষণ করুন।",
                color: "bg-orange-500",
                bg: "bg-orange-50",
              },
              {
                icon: Shield,
                title: "পেমেন্ট ট্র্যাকিং",
                desc: "bKash, Nagad, Cash on Delivery, Bank Transfer — সব পেমেন্ট মেথড ট্র্যাক করুন।",
                color: "bg-green-500",
                bg: "bg-green-50",
              },
              {
                icon: Users,
                title: "মাল্টি-চ্যানেল ট্র্যাকিং",
                desc: "Facebook, WhatsApp, Instagram, Direct Channel — প্রতিটি সোর্স থেকে কতটি অর্ডার আসছে জানুন।",
                color: "bg-pink-500",
                bg: "bg-pink-50",
              },
            ].map((f) => (
              <div key={f.title} className="group bg-white border-2 border-gray-100 rounded-3xl p-7 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
                <div className={`${f.bg} w-14 h-14 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <f.icon className={`h-7 w-7 ${f.color.replace("bg-", "text-")}`} />
                </div>
                <h3 className="font-display font-bold text-xl text-foreground mb-3">{f.title}</h3>
                <p className="text-muted-foreground font-medium leading-relaxed text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24 bg-gradient-to-b from-indigo-50/50 to-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground tracking-tight mb-5">
              মাত্র ৩ ধাপে শুরু করুন
            </h2>
            <p className="text-lg text-muted-foreground font-medium">সহজ সেটআপ, কোনো টেকনিক্যাল জ্ঞান প্রয়োজন নেই</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-primary/30 to-primary/30" />
            {[
              {
                step: "01",
                title: "একাউন্ট তৈরি করুন",
                desc: "আপনার শপের নাম এবং মোবাইল নম্বর দিয়ে বিনামূল্যে রেজিস্ট্রেশন করুন।",
                color: "bg-indigo-500",
              },
              {
                step: "02",
                title: "অর্ডার যোগ করুন",
                desc: "Facebook বা WhatsApp থেকে অর্ডার পেলে সাথে সাথে যোগ করুন।",
                color: "bg-teal-500",
              },
              {
                step: "03",
                title: "ট্র্যাক ও ম্যানেজ করুন",
                desc: "ডেলিভারি স্ট্যাটাস আপডেট করুন, ইনভয়েস পাঠান, পেমেন্ট ট্র্যাক করুন।",
                color: "bg-violet-500",
              },
            ].map((step) => (
              <div key={step.step} className="text-center relative">
                <div className={`${step.color} text-white font-display font-bold text-2xl w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                  {step.step}
                </div>
                <h3 className="font-display font-bold text-xl text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground font-medium text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-display font-bold text-4xl text-foreground mb-4">সফল উদ্যোক্তারা বলছেন</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Ayesha Rahman",
                shop: "Ayesha Fashion House",
                text: "এই টুলটি আমার ব্যবসাকে সম্পূর্ণ বদলে দিয়েছে। এখন অর্ডার ট্র্যাক করা অনেক সহজ।",
                stars: 5,
              },
              {
                name: "Karim Hossain",
                shop: "BD Electronics Corner",
                text: "ইনভয়েস জেনারেশন ফিচারটা দারুণ! কাস্টমাররা এখন প্রফেশনাল ইনভয়েস পায়।",
                stars: 5,
              },
              {
                name: "Nusrat Jahan",
                shop: "Nusrat's Boutique",
                text: "CSV এক্সপোর্ট দিয়ে প্রতি মাসের হিসাব রাখা অনেক সহজ হয়েছে।",
                stars: 5,
              },
            ].map((t) => (
              <div key={t.name} className="bg-gray-50 rounded-3xl p-7 border border-gray-100">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-foreground font-medium leading-relaxed mb-5 text-sm">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-bold text-sm text-foreground">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.shop}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="pricing" className="py-24 bg-gradient-to-br from-indigo-600 to-indigo-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-teal-300 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 border border-white/20 rounded-full px-4 py-1.5 mb-8">
            <Zap className="h-3.5 w-3.5 text-yellow-300" />
            <span className="text-sm font-bold text-white">সম্পূর্ণ বিনামূল্যে শুরু করুন</span>
          </div>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white tracking-tight mb-6">
            আজই আপনার F-Commerce ব্যবসা অর্গানাইজ করুন
          </h2>
          <p className="text-indigo-200 text-lg font-medium mb-10">
            কোনো ক্রেডিট কার্ড প্রয়োজন নেই। বিনামূল্যে একাউন্ট তৈরি করুন এবং এখনই শুরু করুন।
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register">
              <button className="flex items-center gap-2 px-8 py-4 text-lg font-bold text-primary bg-white rounded-2xl hover:bg-indigo-50 shadow-xl transition-all hover:-translate-y-1">
                এখনই শুরু করুন — বিনামূল্যে
                <ArrowRight className="h-5 w-5" />
              </button>
            </Link>
            <Link href="/login">
              <button className="flex items-center gap-2 px-8 py-4 text-lg font-bold text-white border-2 border-white/40 rounded-2xl hover:bg-white/10 transition-all">
                লগইন করুন
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="bg-primary p-1.5 rounded-lg">
                <Package2 className="h-5 w-5 text-white" />
              </div>
              <span className="font-display font-bold text-white text-lg">
                F-Commerce Tracker <span className="text-primary text-sm">PRO</span>
              </span>
            </div>
            <div className="flex items-center gap-6 text-sm font-medium">
              <a href="#features" className="hover:text-white transition-colors">Features</a>
              <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
              <Link href="/login" className="hover:text-white transition-colors">Login</Link>
              <Link href="/register" className="hover:text-white transition-colors">Register</Link>
            </div>
            <p className="text-sm">© 2025 BD F-Commerce Tracker Pro. Made with ❤️ for Bangladesh</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
