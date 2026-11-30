import { auth } from "@/auth";
import { db } from "@/db";
import { orderRequests } from "@/db/schema";
import { eq } from "drizzle-orm";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { FileText, Gift, MessageCircle, PackageOpen, ShoppingBag } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { brand } from "@/data/catalog";

type OrderWithStatus = {
  id: number;
  itemType: string;
  itemName: string;
  quantity: number;
  priceLabel: string;
  receptionMode: string;
  status: string;
  createdAt: Date;
};

export default async function ComptePage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/connexion");
  }

  const userId = Number(session.user.id);

  const orders = await db
    .select()
    .from(orderRequests)
    .where(eq(orderRequests.userId, userId))
    .orderBy(orderRequests.createdAt);

  return (
    <div className="min-h-[70vh]">
      <section className="section-space">
        <div className="shell">
          <SectionHeading
            eyebrow="Mon compte"
            title={<>Votre historique <span className="text-gold">de commandes</span></>}
            description="Retrouvez ici l’ensemble de vos commandes passées chez WA FÀ-KÒ."
          />

          {orders.length === 0 ? (
            <div className="mt-10 flex flex-col items-center justify-center text-center">
              <div className="mb-6 text-gold"><PackageOpen size={56} strokeWidth={1.2} /></div>
              <h3 className="font-display text-2xl font-semibold text-cream">Aucune commande pour l’instant</h3>
              <p className="mt-3 text-cream/65">Découvrez nos boissons et coffrets pour passer votre première commande.</p>
              <div className="mt-8">
                <Link href="/boissons" className="btn btn-gold">
                  Découvrir le catalogue
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-10 space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="card-dark p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div>
                    <span className="badge mb-2 inline-flex items-center gap-2">
                      {order.itemType === "coffret" ? <Gift size={14} /> : <ShoppingBag size={14} />}
                      {order.itemType === "coffret" ? "Coffret XWÉ FÀ" : "Boisson"}
                    </span>
                    <h3 className="font-display text-xl font-semibold text-cream">{order.itemName}</h3>
                    <p className="mt-1 text-sm text-cream/60">
                      {order.quantity} × {order.priceLabel} · {order.receptionMode}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-right">
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wider text-cream/50">
                        Statut
                      </span>
                      <span className="badge badge-solid">{order.status}</span>
                    </div>
                    <a
                      href={`/api/invoice/${order.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gold/30 bg-gold/6 text-gold text-xs font-bold hover:bg-gold hover:text-ink transition-colors"
                    >
                      <FileText size={14} /> Facture
                    </a>
                    <span className="font-display text-lg text-gold">{order.createdAt.toLocaleDateString("fr-FR")}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section-space-sm bg-night/40 border-t border-cream/10">
        <div className="shell">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row md:items-center px-6 py-10">
            <div className="text-center">
              <span className="eyebrow">Besoin d’aide ?</span>
              <h3 className="font-display text-xl font-semibold text-cream">WA FÀ-KÒ vous accompagne</h3>
            </div>
            <a
              href={`https://wa.me/${brand.whatsappNumber}?text=Bonjour%20WA%20F%C3%80-K%C3%80%2C%20je%20souhaite%20en%20savoir%20plus%20sur%20mes%20commandes.`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              <MessageCircle size={17} /> Nous écrire sur WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
