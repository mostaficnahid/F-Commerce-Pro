import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { LayoutDashboard, ShoppingBag, LogOut, Package2, Menu, Settings, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeToggle } from "@/components/theme-toggle";

export function Layout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Orders", href: "/orders", icon: ShoppingBag },
    { name: "Shop Settings", href: "/settings", icon: Settings },
  ];

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row w-full">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-sidebar border-b border-sidebar-border no-print">
        <div className="flex items-center gap-2 text-primary font-bold text-lg font-display">
          <Package2 className="h-6 w-6" />
          <span>Tracker Pro</span>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 -mr-2 text-sidebar-foreground hover:bg-sidebar-accent rounded-lg transition-colors"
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
              w-72 bg-sidebar border-r border-sidebar-border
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
              <div className="p-5 rounded-2xl bg-white border border-sidebar-border shadow-sm">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Your Shop</p>
                <p className="font-bold text-sidebar-foreground text-lg truncate leading-tight">{user.shopName}</p>
              </div>
            </div>

            <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto">
              {navItems.map((item) => {
                const isActive = location === item.href;
                return (
                  <Link 
                    key={item.name} 
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`
                      flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium border-l-4
                      ${isActive 
                        ? "bg-sidebar-accent text-sidebar-primary border-sidebar-primary font-semibold" 
                        : "border-transparent text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground"
                      }
                    `}
                  >
                    <item.icon className={`h-5 w-5 ${isActive ? "text-sidebar-primary" : "opacity-70"}`} />
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            {/* Theme Picker */}
            <div className="px-4 pb-3">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2 px-1">Theme</p>
              <ThemeToggle variant="panel" />
            </div>

            <div className="p-4 mt-auto mb-2 border-t border-sidebar-border">
              <button
                onClick={() => logout()}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sidebar-foreground border border-sidebar-border bg-card hover:text-destructive hover:border-destructive/30 hover:bg-destructive/5 rounded-xl transition-all font-medium shadow-sm"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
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
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden print-container bg-background">
        <div className="flex-1 overflow-y-auto p-4 md:p-8 print-container">
          <div className="max-w-6xl mx-auto print-container">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
