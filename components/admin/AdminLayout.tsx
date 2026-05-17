import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { adminApi } from "@/lib/admin-api";
import {
  LayoutDashboard, Type, Wrench, Star, FolderOpen,
  Info, Phone, LogOut, Menu, X, ExternalLink
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const navItems = [
  { href: "/admin/dashboard", label: "Übersicht", icon: LayoutDashboard },
  { href: "/admin/hero", label: "Hero-Bereich", icon: Type },
  { href: "/admin/leistungen", label: "Leistungen", icon: Wrench },
  { href: "/admin/kundenstimmen", label: "Kundenstimmen", icon: Star },
  { href: "/admin/referenzen", label: "Referenzen", icon: FolderOpen },
  { href: "/admin/ueber-uns", label: "Über uns", icon: Info },
  { href: "/admin/kontakt", label: "Kontaktdaten", icon: Phone },
];

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [username, setUsername] = useState<string>("");

  useEffect(() => {
    adminApi.auth.me().then((data) => {
      if (!data.authenticated) setLocation("/admin/login");
      else setUsername(data.username ?? "admin");
    }).catch(() => setLocation("/admin/login"));
  }, [setLocation]);

  const handleLogout = async () => {
    await adminApi.auth.logout();
    toast.success("Abgemeldet");
    setLocation("/admin/login");
  };

  return (
    <div className="min-h-screen bg-[hsl(40,10%,95%)] flex">
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-[hsl(215,20%,18%)] text-white flex flex-col
        transform transition-transform duration-200
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:relative lg:translate-x-0
      `}>
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <div>
            <p className="font-bold text-sm text-white leading-tight">Goldberg Dachdeckerei</p>
            <p className="text-xs text-white/50 mt-0.5">Admin-Bereich</p>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-white/60 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-grow px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = location === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? "bg-[hsl(22,65%,52%)] text-white"
                    : "text-white/70 hover:text-white hover:bg-white/10"
                }`}
                data-testid={`nav-${href.split("/").pop()}`}
              >
                <Icon className="h-4 w-4 flex-shrink-0" />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="px-3 py-4 border-t border-white/10 space-y-2">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/10 transition-colors"
          >
            <ExternalLink className="h-4 w-4" />
            Website ansehen
          </a>
          <div className="flex items-center justify-between px-3 py-2">
            <span className="text-xs text-white/40">{username}</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="text-white/60 hover:text-white hover:bg-white/10 h-7 px-2"
              data-testid="button-logout"
            >
              <LogOut className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </aside>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden bg-[hsl(215,20%,18%)] text-white px-4 py-3 flex items-center gap-3">
          <button onClick={() => setSidebarOpen(true)} data-testid="button-menu">
            <Menu className="h-5 w-5" />
          </button>
          <span className="font-bold text-sm">Admin-Bereich</span>
        </header>
        <main className="flex-1 p-6 md:p-8 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
