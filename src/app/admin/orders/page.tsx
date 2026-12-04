"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { BellRing, FileText, PackageOpen, Smartphone } from "lucide-react";

type Order = {
  id: number;
  itemType: string;
  itemSlug: string;
  itemName: string;
  priceLabel: string;
  quantity: number;
  receptionMode: string;
  deliveryAddress: string;
  customerName: string;
  phone: string;
  notes: string;
  userId: number | null;
  status: string;
  totalAmount: string | null;
  paymentRef: string | null;
  paymentMethod: string | null;
  paymentStatus: string | null;
  createdAt: string;
};

const formatXof = (amount: string | null) => {
  const value = Number(amount);
  return Number.isSafeInteger(value) && value > 0
    ? `${new Intl.NumberFormat("fr-FR").format(value)} FCFA`
    : "—";
};

export default function AdminOrdersPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session?.user || session.user.role !== "admin") {
      router.push("/connexion");
      return;
    }
  }, [session, router]);

  useEffect(() => {
    fetch("/api/orders")
      .then((r) => r.json())
      .then((data) => {
        if (data.ok) setOrders(data.orders || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [session]);

  const updateStatus = async (orderId: number, newStatus: string) => {
    const res = await fetch(`/api/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    if (res.ok) {
      setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)));
    }
  };

  const updatePaymentStatus = async (orderId: number, paymentStatus: string) => {
    const res = await fetch(`/api/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paymentStatus }),
    });
    if (res.ok) {
      setOrders((prev) => {
        const selectedOrder = prev.find((order) => order.id === orderId);
        return prev.map((order) => (
          selectedOrder?.paymentRef && order.paymentRef === selectedOrder.paymentRef
            ? { ...order, paymentStatus }
            : order.id === orderId ? { ...order, paymentStatus } : order
        ));
      });
    } else {
      alert("Impossible de mettre à jour le statut du paiement.");
    }
  };

  const sendReminder = async (orderId: number) => {
    const res = await fetch("/api/reminders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderIds: [orderId] }),
    });
    if (res.ok) {
      const result = await res.json();
      alert(result.message || "Relance envoyée.");
    } else {
      alert("Échec de la relance.");
    }
  };

  const sendBulkReminder = async () => {
    const pending = orders.filter((o) => o.status === "pending");
    if (pending.length === 0) {
      alert("Aucune commande en attente à relancer.");
      return;
    }
    const res = await fetch("/api/reminders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ days: 0 }),
    });
    if (res.ok) {
      const result = await res.json();
      alert(result.message);
    } else {
      alert("Échec des relances.");
    }
  };

  if (loading) return <div className="text-cream/60">Chargement…</div>;

  const statuses = ["pending", "confirmed", "preparing", "delivered", "cancelled"];
  const statusLabels: Record<string, string> = {
    pending: "En attente",
    confirmed: "Confirmée",
    preparing: "En préparation",
    delivered: "Livrée",
    cancelled: "Annulée",
  };
  const paymentStatusLabels: Record<string, string> = {
    awaiting_verification: "À vérifier",
    verified: "Vérifié",
    rejected: "Refusé",
    awaiting: "En attente",
    approved: "Approuvé",
    cancelled: "Annulé",
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-cream mb-2">Gestion des commandes</h2>
          <p className="text-cream/60 text-sm">Suivez et mettez à jour le statut des commandes clients.</p>
        </div>
        <button
          onClick={sendBulkReminder}
          className="px-4 py-2 rounded-xl border border-gold/30 bg-gold/6 text-gold text-xs font-bold hover:bg-gold hover:text-ink transition-colors"
        >
          <BellRing size={15} /> Relancer toutes les en attente
        </button>
      </div>

      <div className="bg-night/40 border border-cream/10 rounded-[2rem] p-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-cream/10 text-left">
              <th className="pb-3 text-cream/50 font-semibold uppercase tracking-wider text-xs">Client</th>
              <th className="pb-3 text-cream/50 font-semibold uppercase tracking-wider text-xs">Article</th>
              <th className="pb-3 text-cream/50 font-semibold uppercase tracking-wider text-xs text-right">Qté × Prix</th>
              <th className="pb-3 text-cream/50 font-semibold uppercase tracking-wider text-xs">Mode</th>
              <th className="pb-3 text-cream/50 font-semibold uppercase tracking-wider text-xs">Paiement</th>
              <th className="pb-3 text-cream/50 font-semibold uppercase tracking-wider text-xs">Statut</th>
              <th className="pb-3 text-cream/50 font-semibold uppercase tracking-wider text-xs">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-cream/5 last:border-0">
                <td className="py-4 text-cream/70">{order.customerName}</td>
                <td className="py-4 text-cream/70">{order.itemName}</td>
                <td className="py-4 text-right text-cream/70">{order.quantity} × {order.priceLabel}</td>
                <td className="py-4 text-cream/70">{order.receptionMode}</td>
                <td className="py-4 text-cream/70">
                  {order.paymentMethod ? (
                    <div className="space-y-2">
                      <p>{order.paymentMethod}</p>
                      <p className="text-xs text-cream/45">{order.paymentRef}</p>
                      <p className="text-xs text-cream/65">Montant attendu : {formatXof(order.totalAmount)}</p>
                      <select
                        value={order.paymentStatus ?? "awaiting_verification"}
                        onChange={(event) => updatePaymentStatus(order.id, event.target.value)}
                        aria-label={`Statut du paiement de ${order.customerName}`}
                        className="bg-night border border-cream/10 text-cream text-xs rounded px-2 py-1 focus:ring-2 focus:ring-gold outline-none"
                      >
                        {["awaiting_verification", "verified", "rejected"].map((paymentStatus) => (
                          <option key={paymentStatus} value={paymentStatus}>
                            {paymentStatusLabels[paymentStatus]}
                          </option>
                        ))}
                      </select>
                      <a
                        href={`/api/orders/${order.id}/proof`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-xs font-bold text-gold underline underline-offset-2"
                      >
                        Voir la preuve
                      </a>
                    </div>
                  ) : order.paymentStatus ? paymentStatusLabels[order.paymentStatus] ?? order.paymentStatus : "—"}
                </td>
                <td className="py-4">
                  <select
                    value={order.status}
                    onChange={(e) => updateStatus(order.id, e.target.value)}
                    className="bg-night border border-cream/10 text-cream text-xs rounded px-2 py-1 focus:ring-2 focus:ring-gold outline-none"
                  >
                    {statuses.map((s) => (
                      <option key={s} value={s}>
                        {statusLabels[s]}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="py-4">
                  <div className="flex gap-2">
                    <a
                      href={`/api/invoice/${order.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 px-3 py-1.5 rounded-xl border border-gold/30 bg-gold/6 text-gold text-xs font-bold hover:bg-gold hover:text-ink transition-colors"
                    >
                      <FileText size={14} /> Facture
                    </a>
                    <button
                      onClick={() => sendReminder(order.id)}
                      disabled={order.status !== "pending"}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-xl border border-gold/30 bg-gold/6 text-gold text-xs font-bold hover:bg-gold hover:text-ink transition-colors opacity-70"
                    >
                      <Smartphone size={14} /> Relancer
                    </button>
                    <Link
                      href={`/compte?order=${order.id}`}
                      className="px-3 py-1.5 rounded-xl border border-cream/20 text-cream/60 text-xs hover:text-gold hover:border-gold transition-colors"
                    >
                      Voir
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {orders.length === 0 && (
        <div className="text-center py-20 text-cream/60">
          <div className="mb-4 text-gold"><PackageOpen size={48} strokeWidth={1.2} /></div>
          <h3 className="font-display text-xl font-semibold text-cream">Aucune commande</h3>
          <p className="text-sm mt-2">Les commandes apparaissent ici dès qu’un client passe commande.</p>
        </div>
      )}
    </div>
  );
}
