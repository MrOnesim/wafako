"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { usePathname } from "next/navigation";
import { LayoutDashboard, LogOut, ShoppingBag, Users, type LucideIcon } from "lucide-react";

const adminNav: Array<{ href: string; label: string; icon: LucideIcon }> = [
  { href: "/admin", label: "Tableau de bord", icon: LayoutDashboard },
  { href: "/admin/orders", label: "Commandes", icon: ShoppingBag },
  { href: "/admin/users", label: "Clients", icon: Users },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();
  const pathname = usePathname();

  return (
    <div className="flex h-screen overflow-hidden bg-ink">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-cream/10 bg-night/80 backdrop-blur-xl">
        <div className="p-6">
          <div className="text-gold text-2xl font-bold font-display mb-6">WA FÀ-KÒ</div>
          <div className="text-xs text-cream/50 mb-8">Administration</div>
          {adminNav.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                  isActive
                    ? "bg-gold/10 text-gold border border-gold/30"
                    : "text-cream/60 hover:text-gold hover:bg-gold/5"
                }`}
              >
                <item.icon size={18} />
                <span className="font-semibold text-sm">{item.label}</span>
              </Link>
            );
          })}
          <div className="mt-auto pt-6 border-t border-cream/10">
            <Link
              href="/api/auth/signout?callbackUrl=/"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-cream/60 hover:text-gold transition-colors"
            >
              <LogOut size={18} /> Déconnexion
            </Link>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 overflow-y-auto bg-ink">
        <header className="sticky top-0 z-20 bg-ink/90 backdrop-blur-md border-b border-cream/10 px-8 py-6">
          <h1 className="font-display text-2xl font-semibold text-cream">
            {adminNav.find((n) => n.href === pathname || pathname.startsWith(`${n.href}/`))?.label || "Admin"}
          </h1>
          <div className="flex items-center gap-3 text-sm text-cream/50 mt-2">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />{" "}
              Connecté en tant que <span className="font-bold text-gold">{session?.user?.name}</span>
            </span>
          </div>
        </header>

        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}
