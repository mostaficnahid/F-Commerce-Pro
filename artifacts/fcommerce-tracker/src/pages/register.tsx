import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Link, Redirect } from "wouter";
import { Package2, Loader2, Phone, Eye, EyeOff, ChevronLeft } from "lucide-react";
import { customFetch } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

type AuthTab = "password" | "phone";
type OtpStep = "phone" | "verify";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="#1877F2" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export default function Register() {
  const { register, isRegistering, user, isLoading } = useAuth();
  const { toast } = useToast();

  const [tab, setTab] = useState<AuthTab>("password");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [shopName, setShopName] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [phone, setPhone] = useState("");
  const [phoneShopName, setPhoneShopName] = useState("");
  const [otpStep, setOtpStep] = useState<OtpStep>("phone");
  const [otp, setOtp] = useState("");
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [devOtp, setDevOtp] = useState<string | null>(null);

  if (isLoading) return null;
  if (user) return <Redirect to="/dashboard" />;

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    register({ username, password, shopName });
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim() || !phoneShopName.trim()) return;
    setIsSendingOtp(true);
    try {
      const res = await customFetch<{ message: string; devOtp?: string }>("/api/auth/otp/send", {
        method: "POST",
        body: JSON.stringify({ phone, shopName: phoneShopName }),
        headers: { "Content-Type": "application/json" },
      });
      setOtpStep("verify");
      if (res.devOtp) {
        setDevOtp(res.devOtp);
        toast({ title: "Dev Mode OTP", description: `Your OTP is: ${res.devOtp}` });
      } else {
        toast({ title: "OTP sent!", description: "Check your phone for the verification code." });
      }
    } catch (err: any) {
      toast({ title: "Failed to send OTP", description: err?.message || "Please try again.", variant: "destructive" });
    } finally {
      setIsSendingOtp(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp.trim()) return;
    setIsVerifyingOtp(true);
    try {
      await customFetch<{ user: any }>("/api/auth/otp/verify", {
        method: "POST",
        body: JSON.stringify({ phone, code: otp, shopName: phoneShopName }),
        headers: { "Content-Type": "application/json" },
      });
      window.location.href = `${BASE}/dashboard`;
    } catch (err: any) {
      toast({ title: "Invalid OTP", description: err?.message || "Please check the code.", variant: "destructive" });
    } finally {
      setIsVerifyingOtp(false);
    }
  };

  const handleGoogleRegister = () => {
    window.location.href = "/api/auth/oauth/google";
  };

  const handleFacebookRegister = () => {
    window.location.href = "/api/auth/oauth/facebook";
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-background">
      <div className="absolute inset-0 z-0">
        <img
          src={`${import.meta.env.BASE_URL}images/auth-bg.png`}
          alt=""
          className="w-full h-full object-cover opacity-50 mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-background/80 backdrop-blur-[100px]" />
      </div>

      <div className="relative z-10 w-full max-w-md p-4">
        <Link href="/">
          <button className="flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground mb-4 transition-colors">
            <ChevronLeft className="h-4 w-4" />
            Back to home
          </button>
        </Link>

        <div className="bg-white/90 backdrop-blur-xl border border-border/50 rounded-3xl p-8 shadow-2xl shadow-black/5">
          <div className="flex flex-col items-center mb-7">
            <div className="bg-primary p-3.5 rounded-2xl mb-4 text-white shadow-lg shadow-primary/30">
              <Package2 className="h-7 w-7" />
            </div>
            <h1 className="text-2xl font-display font-bold text-foreground tracking-tight">Create Account</h1>
            <p className="text-muted-foreground mt-1 text-center font-medium text-sm">Start tracking your F-Commerce business</p>
          </div>

          {/* Tabs */}
          <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
            <button
              onClick={() => setTab("password")}
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${tab === "password" ? "bg-white text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
            >
              Username
            </button>
            <button
              onClick={() => { setTab("phone"); setOtpStep("phone"); setDevOtp(null); }}
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${tab === "phone" ? "bg-white text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
            >
              <Phone className="h-3.5 w-3.5" /> Phone OTP
            </button>
          </div>

          {tab === "password" && (
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-foreground ml-1">Shop Name</label>
                <input
                  required
                  type="text"
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl bg-background border-2 border-border/80 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium"
                  placeholder="e.g. BD Fashion Store"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-foreground ml-1">Username</label>
                <input
                  required
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl bg-background border-2 border-border/80 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium"
                  placeholder="Choose a username"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-foreground ml-1">Password</label>
                <div className="relative">
                  <input
                    required
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-background border-2 border-border/80 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium pr-12"
                    placeholder="Create a password"
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <button
                type="submit"
                disabled={isRegistering}
                className="w-full mt-2 py-3.5 rounded-xl font-bold bg-primary text-primary-foreground shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-70 transition-all flex justify-center items-center"
              >
                {isRegistering ? <Loader2 className="h-5 w-5 animate-spin" /> : "Create Account"}
              </button>
            </form>
          )}

          {tab === "phone" && otpStep === "phone" && (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-foreground ml-1">Shop Name</label>
                <input
                  required
                  type="text"
                  value={phoneShopName}
                  onChange={(e) => setPhoneShopName(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl bg-background border-2 border-border/80 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium"
                  placeholder="e.g. BD Fashion Store"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-foreground ml-1">Mobile Number</label>
                <div className="flex gap-2">
                  <div className="bg-gray-100 border-2 border-border/80 rounded-xl px-3 flex items-center text-sm font-bold text-foreground shrink-0">
                    🇧🇩 +880
                  </div>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="flex-1 px-4 py-3.5 rounded-xl bg-background border-2 border-border/80 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium"
                    placeholder="01XXXXXXXXX"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={isSendingOtp}
                className="w-full py-3.5 rounded-xl font-bold bg-primary text-primary-foreground shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-70 transition-all flex justify-center items-center gap-2"
              >
                {isSendingOtp ? <Loader2 className="h-5 w-5 animate-spin" /> : <><Phone className="h-4 w-4" /> Send OTP</>}
              </button>
            </form>
          )}

          {tab === "phone" && otpStep === "verify" && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <button type="button" onClick={() => { setOtpStep("phone"); setOtp(""); setDevOtp(null); }} className="flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors mb-1">
                <ChevronLeft className="h-4 w-4" /> Change number
              </button>
              <p className="text-sm text-muted-foreground font-medium">OTP sent to <span className="font-bold text-foreground">+880 {phone.replace(/^0/, "")}</span></p>
              {devOtp && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm font-medium text-amber-800">
                  🔧 Dev Mode — Your OTP: <span className="font-mono font-bold text-lg">{devOtp}</span>
                </div>
              )}
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-foreground ml-1">Enter OTP</label>
                <input
                  required
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  className="w-full px-4 py-3.5 rounded-xl bg-background border-2 border-border/80 text-foreground text-center text-2xl font-mono font-bold tracking-widest focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
                  placeholder="——  ——  ——"
                />
              </div>
              <button
                type="submit"
                disabled={isVerifyingOtp || otp.length < 6}
                className="w-full py-3.5 rounded-xl font-bold bg-primary text-primary-foreground shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-70 transition-all flex justify-center items-center"
              >
                {isVerifyingOtp ? <Loader2 className="h-5 w-5 animate-spin" /> : "Verify & Create Account"}
              </button>
            </form>
          )}

          {/* Social divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">or sign up with</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleGoogleRegister}
              className="flex items-center justify-center gap-2 py-3 px-4 border-2 border-border/80 rounded-xl font-bold text-sm text-foreground hover:border-primary/30 hover:bg-gray-50 transition-all"
            >
              <GoogleIcon />
              Google
            </button>
            <button
              onClick={handleFacebookRegister}
              className="flex items-center justify-center gap-2 py-3 px-4 border-2 border-border/80 rounded-xl font-bold text-sm text-foreground hover:border-primary/30 hover:bg-gray-50 transition-all"
            >
              <FacebookIcon />
              Facebook
            </button>
          </div>

          <p className="mt-6 text-center text-sm font-medium text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="font-bold text-primary hover:underline transition-colors">
              Log in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
