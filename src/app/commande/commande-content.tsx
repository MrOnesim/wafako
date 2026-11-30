"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { useSession } from "next-auth/react";
import { useState, type FormEvent } from "react";
import { CreditCard, MapPin, MessageCircle, ShoppingBag, Store } from "lucide-react";
import { drinks, xweFaCoffrets } from "@/data/catalog";
import { buildGeneralMessage, whatsappUrl } from "@/lib/whatsapp";

type PaymentChoice = "fedapay" | "confirmation";

function findItem(itemType: "boisson" | "coffret", slug: string) {
  if (itemType === "boisson") return drinks.find((item) => item.slug === slug);
  return xweFaCoffrets.find((item) => item.slug === slug);
}

const formatXof = (amount: number) => `${new Intl.NumberFormat("fr-FR").format(amount)} FCFA`;

export function CommandeContent() {
  const { data: session } = useSession();
  const { items, payableItems, quoteItems, subtotalXof, clear, isEmpty } = useCart();
  const userId = session?.user?.id ? Number(session.user.id) : null;
  const [customerName, setCustomerName] = useState(session?.user?.name || "");
  const [email, setEmail] = useState(session?.user?.email || "");
  const [phone, setPhone] = useState("");
  const [receptionMode, setReceptionMode] = useState<"livraison" | "retrait">("livraison");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [payment, setPayment] = useState<PaymentChoice>(quoteItems.length ? "confirmation" : "fedapay");
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "failed">("idle");
  const [error, setError] = useState("");

  if (isEmpty) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
        <div className="mb-6 text-gold"><ShoppingBag size={56} strokeWidth={1.2} /></div>
        <h2 className="font-display text-3xl font-semibold text-cream">Votre panier est vide</h2>
        <p className="mt-3 text-cream/65">Ajoutez des articles avant de passer commande.</p>
        <div className="mt-8">
          <Link href="/boissons" className="btn btn-gold">Découvrir le catalogue</Link>
        </div>
      </div>
    );
  }

  const buildWhatsappMessage = () => {
    const lines = [
      "Bonjour WA FÀ-KÒ,",
      "",
      "Je souhaite passer une commande groupée :",
      "",
    ];
    items.forEach((item, index) => {
      const product = findItem(item.itemType as "boisson" | "coffret", item.itemSlug);
      lines.push(`${index + 1}. ${product?.name ?? item.itemName} × ${item.quantity} (${item.priceLabel})`);
    });
    lines.push("", `Mode de réception : ${receptionMode === "livraison" ? "LIVRAISON" : "RETRAIT"}.`);
    if (receptionMode === "livraison") lines.push(`Adresse / quartier : ${deliveryAddress || "à préciser"}.`);
    if (notes) lines.push(`Précisions : ${notes}.`);
    lines.push(`Nom : ${customerName || "à préciser"}.`, `Téléphone : ${phone || "à préciser"}.`);
    if (email) lines.push(`Email : ${email}.`);
    lines.push("", "Merci de me confirmer disponibilités, montant total et modalités.");
    return lines.join("\n");
  };

  const archiveRequest = () =>
    fetch("/api/reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId,
        items: items.map((item) => ({
          itemType: item.itemType,
          itemSlug: item.itemSlug,
          itemName: item.itemName,
          priceLabel: item.priceLabel,
          quantity: item.quantity,
        })),
        receptionMode,
        deliveryAddress,
        customerName,
        phone,
        notes,
      }),
      keepalive: true,
    });

  const openWhatsapp = (message: string) => {
    const anchor = document.createElement("a");
    anchor.href = whatsappUrl(message);
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };

  const handleConfirmation = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("saving");
    setError("");
    openWhatsapp(buildWhatsappMessage());
    void archiveRequest()
      .then((response) => {
        setStatus(response.ok ? "saved" : "failed");
        if (response.ok) clear();
      })
      .catch(() => setStatus("failed"));
  };

  const handleFedapay = async () => {
    if (!email.trim()) {
      setError("Renseignez votre email pour recevoir la confirmation du paiement Fedapay.");
      setStatus("failed");
      return;
    }
    setStatus("saving");
    setError("");
    try {
      const response = await fetch("/api/payment/fedapay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: payableItems.map((item) => ({
            itemType: item.itemType,
            slug: item.itemSlug,
            format: item.format,
            quantity: item.quantity,
          })),
          customer: { name: customerName, email: email.trim(), phone },
          notes,
          receptionMode,
          deliveryAddress,
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.url) {
        setError(result.error ?? "Le paiement en ligne n’est pas disponible pour le moment.");
        setStatus("failed");
        return;
      }
      window.location.href = result.url;
    } catch {
      setError("Impossible de contacter Fedapay. Réessayez ou choisissez la confirmation WhatsApp.");
      setStatus("failed");
    }
  };

  const canPayOnline = payableItems.length > 0 && quoteItems.length === 0;

  return (
    <div className="min-h-[70vh]">
      <section className="section-space">
        <div className="shell">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
            <div className="space-y-8 lg:w-2/3">
              <div>
                <span className="eyebrow">Commande directe</span>
                <h1 className="font-display mt-4 text-3xl font-semibold text-cream">Finaliser votre commande</h1>
                <p className="mt-3 text-cream/65">
                  Renseignez vos coordonnées, choisissez votre mode de règlement et validez. Les prix affichés
                  sont les prix appliqués, sans frais caché.
                </p>
              </div>

              <form onSubmit={handleConfirmation} className="space-y-7">
                <div className="panel p-7">
                  <span className="eyebrow">Vos informations</span>
                  <div className="mt-6 space-y-5">
                    <div className="form-grid two">
                      <div>
                        <label htmlFor="cmd-name" className="field-label">Nom et prénom *</label>
                        <input id="cmd-name" className="input" value={customerName}
                          onChange={(event) => setCustomerName(event.target.value)} placeholder="Votre nom" required maxLength={120} />
                      </div>
                      <div>
                        <label htmlFor="cmd-phone" className="field-label">Téléphone / WhatsApp *</label>
                        <input id="cmd-phone" type="tel" className="input" value={phone}
                          onChange={(event) => setPhone(event.target.value)} placeholder="+229 ..." required maxLength={40} />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="cmd-email" className="field-label">
                        Email {payment === "fedapay" && canPayOnline ? "* (paiement en ligne)" : "(recommandé)"}
                      </label>
                      <input id="cmd-email" type="email" className="input" value={email}
                        onChange={(event) => setEmail(event.target.value)} placeholder="vous@exemple.com"
                        maxLength={160} required={payment === "fedapay" && canPayOnline} />
                    </div>

                    <div>
                      <span className="field-label">Mode de réception</span>
                      <div className="segmented" role="group" aria-label="Mode de réception">
                        <button type="button" onClick={() => setReceptionMode("livraison")}
                          className={`segmented-option ${receptionMode === "livraison" ? "active" : ""}`}
                          aria-pressed={receptionMode === "livraison"}>
                          <MapPin size={15} /> Livraison
                        </button>
                        <button type="button" onClick={() => setReceptionMode("retrait")}
                          className={`segmented-option ${receptionMode === "retrait" ? "active" : ""}`}
                          aria-pressed={receptionMode === "retrait"}>
                          <Store size={15} /> Retrait
                        </button>
                      </div>
                    </div>

                    {receptionMode === "livraison" ? (
                      <div>
                        <label htmlFor="cmd-address" className="field-label">Quartier ou adresse de livraison *</label>
                        <input id="cmd-address" className="input" value={deliveryAddress}
                          onChange={(event) => setDeliveryAddress(event.target.value)}
                          placeholder="Ex. : Haie Vive, Cotonou" required maxLength={500} />
                      </div>
                    ) : (
                      <div className="notice">Retrait personnel à Cotonou, sur rendez-vous. Le point exact vous sera confirmé par WA FÀ-KÒ.</div>
                    )}

                    <div>
                      <label htmlFor="cmd-notes" className="field-label">Informations complémentaires</label>
                      <textarea id="cmd-notes" className="textarea" value={notes}
                        onChange={(event) => setNotes(event.target.value)}
                        placeholder="Date souhaitée, message à joindre, précisions sur la livraison…" maxLength={2000} />
                    </div>
                  </div>
                </div>

                <div className="panel p-7">
                  <span className="eyebrow">Moyen de paiement</span>
                  <div className="mt-6 grid gap-3">
                    <button type="button" onClick={() => setPayment("fedapay")} disabled={!canPayOnline}
                      className={`rounded-2xl border p-5 text-left transition-colors ${payment === "fedapay" && canPayOnline
                        ? "border-gold bg-gold/10" : "border-cream/15 bg-cream/5"} ${!canPayOnline ? "cursor-not-allowed opacity-50" : ""}`}>
                      <span className="flex items-center gap-3 text-cream">
                        <CreditCard size={20} className="text-gold" />
                        <span className="font-display text-lg">Fedapay — carte & mobile money</span>
                      </span>
                      <span className="mt-2 block text-xs leading-6 text-cream/60">
                        Paiement sécurisé sur la page Fedapay (MTN Moov, Celtiis, carte). {canPayOnline ? "" : "Indisponible avec des articles sur devis."}
                      </span>
                    </button>
                    <button type="button" onClick={() => setPayment("confirmation")}
                      className={`rounded-2xl border p-5 text-left transition-colors ${payment === "confirmation" ? "border-gold bg-gold/10" : "border-cream/15 bg-cream/5"}`}>
                      <span className="flex items-center gap-3 text-cream">
                        <MessageCircle size={20} className="text-gold" />
                        <span className="font-display text-lg">Confirmation par WhatsApp</span>
                      </span>
                      <span className="mt-2 block text-xs leading-6 text-cream/60">
                        Aucun paiement en ligne : WA FÀ-KÒ confirme le montant et les modalités avant règlement.
                      </span>
                    </button>
                  </div>
                </div>

                <div className="panel p-7">
                  <span className="eyebrow">Récapitulatif</span>
                  <div className="mt-6 space-y-4">
                    {items.map((item) => (
                      <div key={`${item.itemType}-${item.itemSlug}-${item.format ?? ""}`}
                        className="flex items-center gap-4 border-b border-cream/10 pb-4 last:border-0">
                        <div className="text-gold"><ShoppingBag size={18} /></div>
                        <div className="flex-1">
                          <div className="flex items-baseline justify-between gap-3">
                            <span className="font-display font-semibold text-cream">{item.itemName}</span>
                            <span className="text-sm text-cream/60">× {item.quantity}</span>
                          </div>
                          <span className="text-xs text-cream/50">{item.priceLabel}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-gold/25 pt-5">
                    <span className="text-sm font-bold uppercase tracking-wider text-cream/70">Total à régler</span>
                    <span className="font-display text-2xl font-bold text-gold">
                      {subtotalXof > 0 ? formatXof(subtotalXof) : "Sur devis"}
                    </span>
                  </div>
                  {quoteItems.length > 0 && (
                    <p className="mt-3 text-xs leading-6 text-cream/55">
                      Les articles sur devis ne sont pas inclus dans le paiement en ligne. Choisissez la confirmation WhatsApp pour les régler.
                    </p>
                  )}
                </div>

                {payment === "fedapay" && canPayOnline ? (
                  <button type="button" onClick={() => void handleFedapay()} disabled={status === "saving"}
                    className="btn btn-gold w-full py-4 text-sm">
                    {status === "saving" ? "Redirection vers Fedapay…" : `Payer ${formatXof(subtotalXof)} avec Fedapay`}
                  </button>
                ) : (
                  <button type="submit" disabled={status === "saving"} className="btn btn-gold w-full py-4 text-sm">
                    {status === "saving" ? "Envoi en cours…" : "Envoyer ma demande sur WhatsApp"}
                  </button>
                )}

                {error && <div className="notice border-red-400/30 bg-red-400/5 text-red-100">{error}</div>}
                {status === "saved" && (
                  <div className="notice">Demande enregistrée et message WhatsApp ouvert. Merci !</div>
                )}
              </form>
            </div>

            <aside className="space-y-6 lg:w-1/3">
              <div className="panel sticky top-24 p-7">
                <h3 className="mb-6 font-display text-xl font-semibold text-cream">Comment ça se passe ?</h3>
                <ul className="space-y-4 text-sm leading-7 text-cream/75">
                  <li className="flex items-start gap-3"><span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-gold" />1. Vous validez le panier et vos coordonnées.</li>
                  <li className="flex items-start gap-3"><span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-gold" />2. Vous réglez avec Fedapay ou demandez confirmation.</li>
                  <li className="flex items-start gap-3"><span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-gold" />3. WA FÀ-KÒ prépare et confirme la livraison ou le retrait.</li>
                </ul>
                <div className="mt-7 border-t border-cream/10 pt-6">
                  <p className="text-xs leading-6 text-cream/55">
                    Une question avant de commander ? Écrivez-nous sur WhatsApp, nous répondons avec plaisir.
                  </p>
                  <a href={whatsappUrl(buildGeneralMessage("une question sur ma commande"))} target="_blank" rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-xs font-extrabold text-gold">
                    <MessageCircle size={15} /> Contacter WA FÀ-KÒ
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
