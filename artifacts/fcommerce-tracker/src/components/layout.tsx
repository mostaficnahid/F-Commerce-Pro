import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { LayoutDashboard, ShoppingBag, LogOut, Package2, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Layout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Orders", href: "/orders", icon: ShoppingBag },
  ];

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row w-full">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-card border-b border-border no-print">
        <div className="flex items-center gap-2 text-primary font-bold text-lg font-display">
          <Package2 className="h-6 w-6" />
          <span>Tracker Pro</span>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 -mr-2 text-muted-foreground hover:bg-muted rounded-lg transition-colors"
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Sidebar */}
      <AnimatePresence>
        {(isMobileMenuOpen || window.innerWidth >= 768) && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: "spring", bounce: 0, duration: 0.3 }}
            className={`
              fixed md:static inset-y-0 left-0 z-50
              w-72 bg-card border-r border-border
              flex flex-col shadow-2xl md:shadow-none
              no-print
            `}
          >
            <div className="p-6 hidden md:flex items-center gap-3 text-primary font-bold text-2xl font-display">
              <div className="bg-primary/10 p-2 rounded-xl text-primary">
                <Package2 className="h-7 w-7" />
              </div>
              <span>Tracker Pro</span>
            </div>

            <div className="px-6 py-4 mb-4">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/10">
                <p className="text-xs font-medium text-primary uppercase tracking-wider mb-1">Your Shop</p>
                <p className="font-bold text-foreground text-lg truncate">{user.shopName}</p>
              </div>
            </div>

            <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
              {navItems.map((item) => {
                const isActive = location === item.href;
                return (
                  <Link 
                    key={item.name} 
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`
                      flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 font-medium
                      ${isActive 
                        ? "bg-primary text-primary-foreground shadow-md shadow-primary/25" 
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }
                    `}
                  >
                    <item.icon className={`h-5 w-5 ${isActive ? "opacity-100" : "opacity-70"}`} />
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            <div className="p-4 mt-auto border-t border-border/50">
              <button
                onClick={() => logout()}
                className="w-full flex items-center gap-3 px-4 py-3.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-xl transition-colors font-medium"
              >
                <LogOut className="h-5 w-5 opacity-70" />
                Logout
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Mobile Menu Backdrop */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden no-print"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden print-container">
        <div className="flex-1 overflow-y-auto p-4 md:p-8 print-container">
          <div className="max-w-6xl mx-auto print-container">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
