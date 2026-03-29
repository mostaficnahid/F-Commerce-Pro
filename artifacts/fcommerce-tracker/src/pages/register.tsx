import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Link, Redirect } from "wouter";
import { Package2, Loader2 } from "lucide-react";

export default function Register() {
  const { register, isRegistering, user, isLoading } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [shopName, setShopName] = useState("");

  if (isLoading) return null;
  if (user) return <Redirect to="/dashboard" />;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    register({ username, password, shopName });
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-background">
      <div className="absolute inset-0 z-0">
        <img 
          src={`${import.meta.env.BASE_URL}images/auth-bg.png`} 
          alt="Background" 
          className="w-full h-full object-cover opacity-50 mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-background/80 backdrop-blur-[100px]" />
      </div>

      <div className="relative z-10 w-full max-w-md p-4">
        <div className="bg-white/90 backdrop-blur-xl border border-border/50 rounded-3xl p-8 shadow-2xl shadow-black/5">
          <div className="flex flex-col items-center mb-8">
            <div className="bg-primary p-4 rounded-2xl mb-5 text-white shadow-lg shadow-primary/30">
              <Package2 className="h-8 w-8" />
            </div>
            <h1 className="text-3xl font-display font-bold text-foreground text-center tracking-tight">Create Account</h1>
            <p className="text-muted-foreground mt-2 text-center font-medium">Start tracking your business today</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground ml-1">Shop Name</label>
              <input
                required
                type="text"
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl bg-background border-2 border-border/80 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200 font-medium"
                placeholder="e.g. BD Fashion Store"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground ml-1">Username</label>
              <input
                required
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl bg-background border-2 border-border/80 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200 font-medium"
                placeholder="Choose a username"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground ml-1">Password</label>
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl bg-background border-2 border-border/80 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200 font-medium"
                placeholder="Create a password"
              />
            </div>

            <button
              type="submit"
              disabled={isRegistering}
              className="w-full mt-6 py-3.5 rounded-xl font-bold bg-primary text-primary-foreground shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 active:shadow-md disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-200 flex justify-center items-center text-lg"
            >
              {isRegistering ? <Loader2 className="h-5 w-5 animate-spin" /> : "Register"}
            </button>
          </form>

          <p className="mt-8 text-center text-sm font-medium text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="font-bold text-primary hover:underline hover:text-primary/80 transition-colors">
              Log in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
