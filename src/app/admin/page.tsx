import { db } from "@/db";
import { orderRequests, users } from "@/db/schema";
import { eq, count, sql } from "drizzle-orm";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  CheckCircle2,
  Clock3,
  Download,
  FileSpreadsheet,
  ShoppingBag,
  Users,
  type LucideIcon,
} from "lucide-react";

export default async function AdminDashboardPage() {
  const session = await auth();

  if (!session?.user || session.user.role !== "admin") {
    redirect("/connexion");
  }

  const totalOrders = await db.select({ count: count() }).from(orderRequests);
  const totalUsers = await db.select({ count: count() }).from(users);

  const pendingOrders = await db
    .select({ count: count() })
    .from(orderRequests)
    .where(eq(orderRequests.status, "pending"));

  const confirmedOrders = await db
    .select({ count: count() })
    .from(orderRequests)
    .where(eq(orderRequests.status, "confirmed"));

  const recentOrders = await db
    .select()
    .from(orderRequests)
    .orderBy(orderRequests.createdAt)
    .limit(5);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-2xl font-semibold text-cream mb-2">Tableau de bord</h2>
        <p className="text-cream/60 text-sm">Vue d’ensemble de l’activité WA FÀ-KÒ.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Commandes totales" value={totalOrders[0].count} icon={ShoppingBag} color="text-gold" />
        <StatCard title="Clients" value={totalUsers[0].count} icon={Users} color="text-cream" />
        <StatCard title="En attente" value={pendingOrders[0].count} icon={Clock3} color="text-goldlight" />
        <StatCard title="Confirmées" value={confirmedOrders[0].count} icon={CheckCircle2} color="text-gold" />
      </div>

      <div className="bg-night/40 border border-cream/10 rounded-[2rem] p-6">
        <h3 className="font-display text-lg font-semibold text-cream mb-4">Exports rapides</h3>
        <div className="flex flex-wrap gap-4">
          <a
            href="/api/export/orders"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl border border-gold/30 bg-gold/6 text-gold text-sm font-bold hover:bg-gold hover:text-ink transition-colors flex items-center gap-2"
          >
            <FileSpreadsheet size={16} /> Exporter les commandes (CSV)
          </a>
          <a
            href="/api/export/users"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl border border-cream/20 text-cream text-sm font-bold hover:border-gold hover:text-gold transition-colors flex items-center gap-2"
          >
            <Download size={16} /> Exporter les clients (CSV)
          </a>
        </div>
      </div>

      <div className="bg-night/40 border border-cream/10 rounded-[2rem] p-6">
        <h3 className="font-display text-lg font-semibold text-cream mb-4">Dernières commandes</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-cream/10 text-left">
                <th className="pb-3 text-cream/50 font-semibold uppercase tracking-wider text-xs">Client</th>
                <th className="pb-3 text-cream/50 font-semibold uppercase tracking-wider text-xs">Article</th>
                <th className="pb-3 text-cream/50 font-semibold uppercase tracking-wider text-xs text-right">Montant</th>
                <th className="pb-3 text-cream/50 font-semibold uppercase tracking-wider text-xs">Statut</th>
                <th className="pb-3 text-cream/50 font-semibold uppercase tracking-wider text-xs">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-b border-cream/5 last:border-0">
                  <td className="py-4 text-cream/70">{order.customerName}</td>
                  <td className="py-4 text-cream/70">{order.itemName}</td>
                  <td className="py-4 text-right text-cream/70">{order.priceLabel}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                      order.status === "pending" ? "bg-gold/10 text-gold border border-gold/30" : "bg-cream/10 text-cream border border-cream/20"
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-4 text-cream/50 text-xs">{new Date(order.createdAt).toLocaleDateString("fr-FR")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, color }: { title: string; value: number; icon: LucideIcon; color: string }) {
  return (
    <div className="p-5 rounded-[2rem] border border-cream/10 bg-night/60">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-cream/50 text-xs font-bold uppercase tracking-wider">{title}</p>
          <p className="font-display text-2xl font-bold text-cream mt-1">{value}</p>
        </div>
        <div className={color}><Icon size={28} strokeWidth={1.6} /></div>
      </div>
    </div>
  );
}
