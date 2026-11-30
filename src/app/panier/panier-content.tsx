"use client";

import Image from "next/image";
import Link from "next/link";
import { CreditCard, Info, MessageCircle, Minus, PackageOpen, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { buildGeneralMessage, whatsappUrl } from "@/lib/whatsapp";

const formatXof = (amount: number) => `${new Intl.NumberFormat("fr-FR").format(amount)} FCFA`;

export function PanierContent({ paymentNotice }: { paymentNotice?: string }) {
  const {
    items,
    removeItem,
    updateQuantity,
    clear,
    totalItems,
    isEmpty,
    subtotalXof,
    payableItems,
    quoteItems,
  } = useCart();

  const noticeBlock = paymentNotice ? (
    <div className="notice mb-8 flex items-start gap-3 border-gold/30 bg-gold/5 text-cream/85">
      <Info size={18} className="mt-0.5 shrink-0 text-gold" />
      <span>{paymentNotice}</span>
    </div>
  ) : null;

  if (isEmpty) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
        {noticeBlock}
        <div className="mb-6 text-gold"><ShoppingBag size={56} strokeWidth={1.2} /></div>
        <h2 className="font-display text-3xl font-semibold text-cream">Votre panier est vide</h2>
        <p className="mt-3 text-cream/65">
          Ajoutez des boissons ou des coffrets XWÉ FÀ depuis le catalogue, puis commandez en quelques clics.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/boissons" className="btn btn-gold">Découvrir les boissons</Link>
          <Link href="/xwe-fa" className="btn btn-outline">Voir XWÉ FÀ</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[70vh]">
      <section className="section-space">
        <div className="shell">
          {noticeBlock}
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="eyebrow">Panier</span>
              <h1 className="font-display mt-4 text-3xl font-semibold text-cream">Votre sélection</h1>
              <p className="mt-3 text-sm text-cream/60">
                Vos articles sont conservés sur cet appareil jusqu’à la validation de la commande.
              </p>
            </div>
            <p className="font-display text-2xl text-gold">
              {totalItems} article{totalItems > 1 ? "s" : ""}
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-4 lg:gap-10">
            <div className="space-y-5 lg:col-span-3">
              {items.map((item) => {
                const key = `${item.itemType}-${item.itemSlug}-${item.format ?? ""}`;
                return (
                  <article key={key} className="card-dark flex gap-5 p-5 sm:p-6">
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-cream/10">
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="96px"
                        className="object-cover object-center"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.2em] text-gold">
                            {item.itemType === "boisson" ? "Boisson traditionnelle" : "Coffret XWÉ FÀ"}
                          </p>
                          <h2 className="font-display mt-1.5 text-xl font-semibold text-cream">{item.itemName}</h2>
                          <p className="mt-1 text-xs text-cream/55">{item.priceLabel}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.itemType, item.itemSlug, item.format)}
                          aria-label={`Retirer ${item.itemName} du panier`}
                          className="grid h-9 w-9 place-items-center rounded-xl border border-cream/15 text-cream/55 transition-colors hover:border-red-400/50 hover:text-red-300"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <div className="mt-4 flex items-center gap-3">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.itemType, item.itemSlug, item.quantity - 1, item.format)}
                            aria-label={`Diminuer la quantité de ${item.itemName}`}
                            className="grid h-9 w-9 place-items-center rounded-xl border border-cream/20 text-cream transition-colors hover:border-gold hover:text-gold"
                          >
                            <Minus size={15} />
                          </button>
                          <span className="w-6 text-center text-sm font-bold text-cream">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.itemType, item.itemSlug, item.quantity + 1, item.format)}
                            aria-label={`Augmenter la quantité de ${item.itemName}`}
                            className="grid h-9 w-9 place-items-center rounded-xl border border-cream/20 text-cream transition-colors hover:border-gold hover:text-gold"
                          >
                            <Plus size={15} />
                          </button>
                        </div>
                        <span className="ml-auto text-sm font-semibold text-gold">
                          {typeof item.priceXof === "number"
                            ? formatXof(item.priceXof * item.quantity)
                            : "Sur devis"}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="lg:col-span-1">
              <div className="panel sticky top-24 p-7">
                <h2 className="font-display mb-6 text-2xl font-semibold text-cream">Récapitulatif</h2>
                <div className="space-y-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-cream/60">Articles ({totalItems})</span>
                    <span className="text-cream">{items.length} ligne{items.length > 1 ? "s" : ""}</span>
                  </div>
                  {payableItems.length > 0 && (
                    <div className="flex justify-between">
                      <span className="text-cream/60">Sous-total</span>
                      <span className="font-semibold text-cream">{formatXof(subtotalXof)}</span>
                    </div>
                  )}
                  {quoteItems.length > 0 && (
                    <div className="flex justify-between">
                      <span className="text-cream/60">Articles sur devis</span>
                      <span className="text-cream">{quoteItems.length}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-cream/10 pt-4 font-bold text-gold">
                    <span>Total à régler</span>
                    <span>{subtotalXof > 0 ? formatXof(subtotalXof) : "Sur devis"}</span>
                  </div>
                </div>
                <div className="mt-6 space-y-3 border-t border-cream/10 pt-6 text-xs leading-6 text-cream/55">
                  <p className="flex items-start gap-2.5">
                    <CreditCard size={15} className="mt-1 shrink-0 text-gold" />
                    Paiement sécurisé par Fedapay : carte bancaire et mobile money (MTN, Moov, Celtiis).
                  </p>
                  <p className="flex items-start gap-2.5">
                    <PackageOpen size={15} className="mt-1 shrink-0 text-gold" />
                    Livraison à Cotonou et environs, ou retrait sur rendez-vous. Frais confirmés avant expédition.
                  </p>
                  {quoteItems.length > 0 && (
                    <p className="flex items-start gap-2.5">
                      <MessageCircle size={15} className="mt-1 shrink-0 text-gold" />
                      Les coffrets XWÉ FÀ restent sur devis : le montant vous sera confirmé par WA FÀ-KÒ.
                    </p>
                  )}
                </div>
                <Link href="/commande" className="btn btn-gold mt-7 w-full text-sm">
                  Passer à la commande
                </Link>
                <button
                  type="button"
                  onClick={() => clear()}
                  className="btn btn-ghost mt-3 w-full text-sm"
                >
                  Vider le panier
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space-sm border-t border-cream/10 bg-night/40">
        <div className="shell">
          <div className="flex flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">
            <div className="text-center md:text-left">
              <span className="eyebrow">Assistance commande</span>
              <h2 className="font-display mt-3 text-xl font-semibold text-cream">WA FÀ-KÒ vous accompagne</h2>
            </div>
            <Link
              href={whatsappUrl(buildGeneralMessage("ma commande en panier"))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline inline-flex items-center gap-2"
            >
              <MessageCircle size={17} /> Commander sur WhatsApp
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
