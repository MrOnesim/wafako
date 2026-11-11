"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { brand } from "@/data/catalog";
import { buildGeneralMessage, whatsappUrl } from "@/lib/whatsapp";

export function PanierContent() {
  const { items, removeItem, updateQuantity, clear, totalItems, isEmpty } = useCart();

  if (isEmpty) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center">
        <div className="text-gold text-6xl mb-6">🛒</div>
        <h2 className="font-display text-3xl font-semibold text-cream">Votre panier est vide</h2>
        <p className="mt-3 text-cream/65">Ajoutez des boissons ou des coffrets depuis le catalogue.</p>
        <div className="mt-8">
          <Link href="/" className="btn btn-gold">
            Découvrir nos boissons et coffrets
          </Link>
        </div>
      </div>
    );
  }

  const totalQuantity = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-[70vh]">
      <section className="section-space">
        <div className="shell">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
            <div>
              <span className="eyebrow">Panier</span>
              <h1 className="font-display text-3xl font-semibold text-cream">Votre sélection</h1>
            </div>
            <p className="text-right font-display text-2xl text-gold">
              {totalQuantity} article{totalQuantity > 1 ? "s" : ""}
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-4 lg:gap-10">
            <div className="lg:col-span-3 space-y-6">
              {items.map((item) => (
                <div
                  key={`${item.itemType}-${item.itemSlug}`}
                  className="card-dark flex flex-col md:flex-row gap-6 p-6 items-start"
                >
                  <div className="relative shrink-0">
                    <span className="badge absolute left-0 top-0 z-10">{item.itemType === "boisson" ? "🍹" : "🎁"}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-xl font-semibold text-cream">{item.itemName}</h3>
                    <p className="mt-1 text-sm text-cream/60">{item.priceLabel}</p>
                    <div className="mt-4 flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.itemType, item.itemSlug, item.quantity - 1)}
                        aria-label="Diminuer"
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cream/20 text-cream transition-colors hover:border-gold hover:text-gold"
                      >
                        −
                      </button>
                      <span className="text-sm font-bold text-cream">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.itemType, item.itemSlug, item.quantity + 1)}
                        aria-label="Augmenter"
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cream/20 text-cream transition-colors hover:border-gold hover:text-gold"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.itemType, item.itemSlug)}
                    aria-label="Retirer"
                    className="shrink-0 text-cream/40 hover:text-gold transition-colors"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="panel p-7 sticky top-24">
                <h2 className="font-display text-2xl font-semibold text-cream mb-6">Récapitulatif</h2>
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-sm">
                    <span className="text-cream/60">Articles ({totalQuantity})</span>
                    <span className="text-cream">Tarifs sur confirmation</span>
                  </div>
                  <div className="border-t border-cream/10 pt-3 flex justify-between text-sm font-bold text-gold">
                    <span>Total</span>
                    <span>Devis personnalisé</span>
                  </div>
                </div>
                <div className="notice mb-6 text-xs">
                  Les prix et disponibilités sont confirmés par WA FÀ-KÒ avant validation de votre commande.
                </div>
                <Link href="/commande" className="btn btn-gold w-full text-sm">
                  Passer à la commande
                </Link>
                <button
                  type="button"
                  onClick={() => clear()}
                  className="mt-3 w-full btn btn-ghost text-sm"
                >
                  Vider le panier
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space-sm bg-night/40 border-t border-cream/10">
        <div className="shell">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row md:items-center px-6 py-10">
            <div className="text-center">
              <span className="eyebrow">Besoin d’aide ?</span>
              <h3 className="font-display text-xl font-semibold text-cream">WA FÀ-KÒ vous accompagne</h3>
            </div>
            <Link
              href={whatsappUrl(buildGeneralMessage("ma commande en panier"))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              💬 Commander sur WhatsApp
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
