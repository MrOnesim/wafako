"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { useSession } from "next-auth/react";
import { brand, drinks, giftBoxes } from "@/data/catalog";
import { buildGeneralMessage, whatsappUrl } from "@/lib/whatsapp";
import { useState, type FormEvent } from "react";

function findItem(itemType: "boisson" | "coffret", slug: string) {
  if (itemType === "boisson") return drinks.find((d) => d.slug === slug);
  return giftBoxes.find((g) => g.slug === slug);
}

export function CommandeContent() {
  const { data: session } = useSession();
  const { items, clear, isEmpty } = useCart();
  const userId = session?.user?.id ? Number(session.user.id) : null;
  const [customerName, setCustomerName] = useState(session?.user?.name || "");
  const [phone, setPhone] = useState("");
  const [receptionMode, setReceptionMode] = useState<"livraison" | "retrait">("livraison");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "failed">("idle");
  const [whatsappLink, setWhatsappLink] = useState("");

  if (isEmpty) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center">
        <div className="text-gold text-6xl mb-6">🛒</div>
        <h2 className="font-display text-3xl font-semibold text-cream">Votre panier est vide</h2>
        <p className="mt-3 text-cream/65">Ajoutez des articles avant de passer commande.</p>
        <div className="mt-8">
          <Link href="/" className="btn btn-gold">
            Découvrir le catalogue
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("saving");

    const lines = [
      "Bonjour WA FÀ-KÒ,",
      "",
      "Je souhaite passer une commande groupée :",
      "",
    ];

    items.forEach((item, index) => {
      const product = findItem(item.itemType as "boisson" | "coffret", item.itemSlug);
      const name = product?.name || item.itemName;
      lines.push(`${index + 1}. ${name} × ${item.quantity} (${item.priceLabel})`);
    });

    lines.push("");
    lines.push(`Mode de réception : ${receptionMode === "livraison" ? "LIVRAISON" : "RETRAIT"}.`);
    if (receptionMode === "livraison") {
      lines.push(`Adresse / quartier : ${deliveryAddress || "à préciser"}.`);
    }
    if (notes) lines.push(`Précisions : ${notes}.`);
    lines.push(`Nom : ${customerName || "à préciser"}.`);
    lines.push(`Téléphone : ${phone || "à préciser"}.`);
    lines.push("");
    lines.push("Merci de me confirmer disponibilités, montant total et modalités.");

    const message = lines.join("\n");
    const link = whatsappUrl(message);
    setWhatsappLink(link);

    const payload = {
      userId,
      items: items.map((i) => ({
        itemType: i.itemType,
        itemSlug: i.itemSlug,
        itemName: i.itemName,
        priceLabel: i.priceLabel,
        quantity: i.quantity,
      })),
      receptionMode,
      deliveryAddress,
      customerName,
      phone,
      notes,
    };

    const anchor = document.createElement("a");
    anchor.href = link;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    void fetch("/api/reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    })
      .then((response) => {
        setStatus(response.ok ? "saved" : "failed");
        if (response.ok) clear();
      })
      .catch(() => setStatus("failed"));
  };

  const handleStripePayment = async () => {
    setStatus("saving");
    try {
      const response = await fetch("/api/payment/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            itemName: i.itemName,
            quantity: i.quantity,
            priceLabel: i.priceLabel,
          })),
          customerEmail: session?.user?.email || "",
          customerName: customerName,
        }),
      });

      const result = await response.json();

      if (result.ok && result.url) {
        window.location.href = result.url;
      } else {
        setStatus("failed");
      }
    } catch {
      setStatus("failed");
    }
  };

  return (
    <div className="min-h-[70vh]">
      <section className="section-space">
        <div className="shell">
          <div className="flex flex-col lg:flex-row lg:items-start gap-10">
            <div className="lg:w-2/3 space-y-8">
              <div>
                <span className="eyebrow">Commande groupée</span>
                <h1 className="font-display text-3xl font-semibold text-cream">Finaliser votre réservation</h1>
                <p className="mt-3 text-cream/65">
                  Votre demande sera transmise à WA FÀ-KÒ qui vous confirmera disponibilités et tarifs.
                  Aucun paiement en ligne pour cette première version.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-7">
                <div className="panel p-7">
                  <span className="eyebrow">Vos informations</span>
                  <div className="mt-6 space-y-5">
                    <div className="form-grid two">
                      <div>
                        <label htmlFor="cmd-name" className="field-label">Nom et prénom *</label>
                        <input
                          id="cmd-name"
                          className="input"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Votre nom"
                          required
                          maxLength={120}
                        />
                      </div>
                      <div>
                        <label htmlFor="cmd-phone" className="field-label">Téléphone / WhatsApp *</label>
                        <input
                          id="cmd-phone"
                          type="tel"
                          className="input"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+229 ..."
                          required
                          maxLength={40}
                        />
                      </div>
                    </div>

                    <div>
                      <span className="field-label">Mode de réception</span>
                      <div className="segmented" role="group" aria-label="Mode de réception">
                        <button
                          type="button"
                          onClick={() => setReceptionMode("livraison")}
                          className={`segmented-option ${receptionMode === "livraison" ? "active" : ""}`}
                          aria-pressed={receptionMode === "livraison"}
                        >
                          🚚 Livraison
                        </button>
                        <button
                          type="button"
                          onClick={() => setReceptionMode("retrait")}
                          className={`segmented-option ${receptionMode === "retrait" ? "active" : ""}`}
                          aria-pressed={receptionMode === "retrait"}
                        >
                          🏪 Retrait
                        </button>
                      </div>
                    </div>

                    {receptionMode === "livraison" ? (
                      <div>
                        <label htmlFor="cmd-address" className="field-label">Quartier ou adresse de livraison *</label>
                        <input
                          id="cmd-address"
                          className="input"
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          placeholder="Ex. : Haie Vive, Cotonou"
                          required
                          maxLength={500}
                        />
                      </div>
                    ) : (
                      <div className="notice">
                        Retrait personnel à Cotonou, sur rendez-vous. Le point exact vous sera confirmé par WA FÀ-KÒ.
                      </div>
                    )}

                    <div>
                      <label htmlFor="cmd-notes" className="field-label">Informations complémentaires</label>
                      <textarea
                        id="cmd-notes"
                        className="textarea"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Date souhaitée, message à joindre, précisions sur la livraison…"
                        maxLength={2000}
                      />
                    </div>
                  </div>
                </div>

                <div className="panel p-7">
                  <span className="eyebrow">Récapitulatif de votre panier</span>
                  <div className="mt-6 space-y-4">
                    {items.map((item) => {
                      const product = findItem(item.itemType as "boisson" | "coffret", item.itemSlug);
                      return (
                        <div key={`${item.itemType}-${item.itemSlug}`} className="flex items-center gap-4 border-b border-cream/10 pb-4 last:border-0">
                          <div className="text-gold text-lg">{item.itemType === "boisson" ? "🍹" : "🎁"}</div>
                          <div className="flex-1">
                            <div className="flex justify-between items-baseline">
                              <span className="font-display text-cream font-semibold">{item.itemName}</span>
                              <span className="text-sm text-cream/60">× {item.quantity}</span>
                            </div>
                            <span className="text-xs text-cream/50">{item.priceLabel}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-gold w-full text-sm py-4"
                  disabled={status === "saving"}
                >
                  {status === "saving" ? "Enregistrement…" : "Valider la réservation"}
                </button>

                {status === "failed" && (
                  <div className="notice border-red-400/30 bg-red-400/5 text-red-100">
                    La réservation n’a pas pu être enregistrée. Votre message WhatsApp est néanmoins prêt.
                  </div>
                )}
                {!process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY.includes("placeholder") ? (
                  <div className="notice mt-4 border-gold/30 bg-gold/5 text-gold/90 text-xs leading-6">
                    Le paiement en ligne sera disponible dès configuration de votre clé Stripe (STRIPE_SECRET_KEY).
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleStripePayment}
                    className="btn btn-outline w-full text-sm py-4 mt-3 border-gold/40 text-gold hover:bg-gold hover:text-ink"
                  >
                    💳 Payer en ligne (Stripe)
                  </button>
                )}
              </form>
            </div>

            <div className="lg:w-1/3 space-y-6">
              <div className="panel p-7 sticky top-24">
                <h3 className="font-display text-xl font-semibold text-cream mb-6">Dernière étape</h3>
                <ul className="space-y-4 text-sm leading-7 text-cream/75">
                  <li className="flex items-start gap-3">
                    <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-gold" />
                    1. Validez votre réservation ci-dessous
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-gold" />
                    2. Ouvrez la conversation WhatsApp préremplie
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-gold" />
                    3. Envoyez le message à WA FÀ-KÒ
                  </li>
                </ul>
                <p className="mt-6 text-xs leading-6 text-cream/50">
                  Votre demande est archivée chez WA FÀ-KÒ. L’équipe vous recontactera pour confirmer.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {whatsappLink && status === "saved" && (
        <section className="section-space-sm bg-gold/5 border-t border-gold/20">
          <div className="shell">
            <div className="rounded-2xl border border-gold/25 bg-gold/8 p-8 text-center">
              <div className="text-gold text-4xl mb-4">✅</div>
              <h3 className="font-display text-2xl font-semibold text-cream mb-3">Réservation enregistrée</h3>
              <p className="lede mb-6 max-w-md mx-auto">
                Votre demande a été envoyée à WA FÀ-KÒ et la conversation WhatsApp est ouverte.
              </p>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold inline-flex items-center gap-2"
              >
                💬 Ouvrir WhatsApp
              </a>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
