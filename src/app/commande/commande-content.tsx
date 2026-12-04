"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { useSession } from "next-auth/react";
import { useState, type FormEvent } from "react";
import { MapPin, MessageCircle, ShoppingBag, Store } from "lucide-react";
import { drinks, xweFaCoffrets } from "@/data/catalog";
import { buildGeneralMessage, whatsappUrl } from "@/lib/whatsapp";

const mobileMoneyMethods = [
  { id: "mtn", label: "MTN Mobile Money", number: "51 22 66 24" },
  { id: "celtiis", label: "Celtiis Cash", number: "01 44 68 97 23" },
  { id: "moov", label: "Moov Money", number: "01 60 08 85 32" },
] as const;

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
  const [deliveryZone, setDeliveryZone] = useState<"" | "centre" | "peripherie">("");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "failed">("idle");
  const [error, setError] = useState("");
  const [orderReference, setOrderReference] = useState("");
  const [whatsappMessage, setWhatsappMessage] = useState("");
  const selectedPaymentMethod = mobileMoneyMethods.find((method) => method.id === paymentMethod);
  const deliveryFeeXof =
    receptionMode === "retrait" ? 0 : deliveryZone === "centre" ? 1000 : deliveryZone === "peripherie" ? 2000 : null;
  const totalToPay = quoteItems.length > 0 || deliveryFeeXof === null
    ? null
    : subtotalXof + deliveryFeeXof;

  if (isEmpty && !orderReference) {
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

  const handleMobileMoney = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (quoteItems.length > 0) {
      setError("Les articles sur devis doivent d’abord être estimés par WA FÀ-KÒ sur WhatsApp.");
      return;
    }
    if (!selectedPaymentMethod || !proofFile) {
      setError("Choisissez le réseau utilisé et ajoutez la capture du paiement.");
      return;
    }
    if (!["image/jpeg", "image/png", "image/webp"].includes(proofFile.type)) {
      setError("La preuve doit être une image JPG, PNG ou WebP.");
      return;
    }
    if (proofFile.size > 3 * 1024 * 1024) {
      setError("La capture d’écran ne doit pas dépasser 3 Mo.");
      return;
    }

    setStatus("saving");
    setError("");
    try {
      const formData = new FormData();
      formData.set("items", JSON.stringify(payableItems.map((item) => ({
        itemType: item.itemType,
        itemSlug: item.itemSlug,
        format: item.format,
        quantity: item.quantity,
      }))));
      formData.set("customerName", customerName);
      formData.set("phone", phone);
      formData.set("notes", notes);
      formData.set("receptionMode", receptionMode);
      formData.set("deliveryAddress", deliveryAddress);
      formData.set("deliveryZone", deliveryZone);
      formData.set("paymentMethod", selectedPaymentMethod.id);
      formData.set("proof", proofFile);

      const response = await fetch("/api/payment/momo", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();
      if (!response.ok || !result.orderRef) {
        setError(result.error ?? "La commande n’a pas pu être enregistrée.");
        setStatus("failed");
        return;
      }

      const message = [
        "Bonjour WA FÀ-KÒ,",
        "",
        "Je viens d’effectuer un paiement Mobile Money pour ma commande.",
        `Référence : ${result.orderRef}`,
        `Réseau : ${selectedPaymentMethod.label}`,
        `Montant total transféré : ${formatXof(result.totalXof)}`,
        "",
        "Articles :",
        ...payableItems.map((item) => `• ${item.itemName} × ${item.quantity} (${item.priceLabel})`),
        `Réception : ${receptionMode === "livraison" ? "Livraison" : "Retrait"}`,
        ...(receptionMode === "livraison"
          ? [`Zone : ${deliveryZone === "centre" ? "Cotonou centre" : "Périphérie"}`, `Adresse : ${deliveryAddress}`]
          : []),
        `Frais de livraison : ${formatXof(result.deliveryFeeXof)}`,
        ...(notes ? [`Précisions : ${notes}`] : []),
        "",
        "La capture du paiement a été déposée sur le site. Merci de vérifier le paiement et de confirmer ma commande.",
      ].join("\n");
      setOrderReference(result.orderRef);
      setWhatsappMessage(message);
      setStatus("saved");
    } catch {
      setError("Impossible d’enregistrer la commande. Vérifiez votre connexion et réessayez.");
      setStatus("failed");
    }
  };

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
                  Renseignez vos coordonnées, effectuez le paiement Mobile Money puis joignez sa capture.
                </p>
              </div>

              <form onSubmit={quoteItems.length > 0 ? handleConfirmation : handleMobileMoney} className="space-y-7">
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
                      <label htmlFor="cmd-email" className="field-label">Email (facultatif)</label>
                      <input id="cmd-email" type="email" className="input" value={email}
                        onChange={(event) => setEmail(event.target.value)} placeholder="vous@exemple.com"
                        maxLength={160} />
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
                      <div className="space-y-5">
                        <div>
                          <label htmlFor="cmd-zone" className="field-label">Zone de livraison *</label>
                          <select id="cmd-zone" className="input" value={deliveryZone}
                            onChange={(event) => setDeliveryZone(event.target.value as "" | "centre" | "peripherie")} required>
                            <option value="">Choisir une zone</option>
                            <option value="centre">Centre de Cotonou — 1 000 FCFA</option>
                            <option value="peripherie">Périphérie — 2 000 FCFA</option>
                          </select>
                        </div>
                        <div>
                          <label htmlFor="cmd-address" className="field-label">Quartier ou adresse de livraison *</label>
                          <input id="cmd-address" className="input" value={deliveryAddress}
                            onChange={(event) => setDeliveryAddress(event.target.value)}
                            placeholder="Ex. : Haie Vive, Cotonou" required maxLength={500} />
                        </div>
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
                  {quoteItems.length > 0 ? (
                    <div className="mt-6 notice">
                      Les articles « sur devis » ne peuvent pas être prépayés ici. Envoyez votre demande sur WhatsApp
                      pour obtenir un devis avant de passer commande.
                    </div>
                  ) : (
                    <div className="mt-6 space-y-5">
                      <div>
                        <label htmlFor="cmd-payment-method" className="field-label">Réseau utilisé pour le dépôt *</label>
                        <select id="cmd-payment-method" className="input" value={paymentMethod}
                          onChange={(event) => setPaymentMethod(event.target.value)} required>
                          <option value="">Choisir un réseau</option>
                          {mobileMoneyMethods.map((method) => (
                            <option key={method.id} value={method.id}>{method.label}</option>
                          ))}
                        </select>
                      </div>
                      <div className="rounded-2xl border border-gold/20 bg-gold/5 p-5 text-sm leading-7 text-cream/75">
                        <p className="font-semibold text-cream">Bénéficiaire : SOSSOU AHOUEFA Générosia</p>
                        <ul className="mt-2 space-y-1">
                          {mobileMoneyMethods.map((method) => (
                            <li key={method.id}>{method.label} : <strong className="text-cream">{method.number}</strong></li>
                          ))}
                        </ul>
                        <p className="mt-3 text-xs text-gold">Merci d’effectuer vos dépôts avec les frais de retrait, s’il vous plaît.</p>
                      </div>
                      <div>
                        <label htmlFor="cmd-proof" className="field-label">Capture d’écran du paiement *</label>
                        <input id="cmd-proof" type="file" accept="image/jpeg,image/png,image/webp"
                          className="input file:mr-3 file:rounded-lg file:border-0 file:bg-gold file:px-3 file:py-2 file:font-bold file:text-ink"
                          onChange={(event) => setProofFile(event.target.files?.[0] ?? null)} required />
                        <p className="mt-2 text-xs text-cream/50">JPG, PNG ou WebP, 3 Mo maximum. La preuve reste privée et sera vérifiée par WA FÀ-KÒ.</p>
                      </div>
                    </div>
                  )}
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
                  {quoteItems.length === 0 && (
                    <div className="mt-6 space-y-3 border-t border-gold/25 pt-5">
                      <div className="flex items-center justify-between text-sm text-cream/65">
                        <span>Articles</span><span>{formatXof(subtotalXof)}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm text-cream/65">
                        <span>Livraison</span>
                        <span>{deliveryFeeXof === null ? "Choisir une zone" : deliveryFeeXof === 0 ? "Gratuite" : formatXof(deliveryFeeXof)}</span>
                      </div>
                      <div className="flex items-center justify-between border-t border-gold/15 pt-3">
                        <span className="text-sm font-bold uppercase tracking-wider text-cream/70">Total à transférer</span>
                        <span className="font-display text-2xl font-bold text-gold">
                          {totalToPay === null ? "À calculer" : formatXof(totalToPay)}
                        </span>
                      </div>
                    </div>
                  )}
                  {quoteItems.length > 0 && (
                    <p className="mt-3 text-xs leading-6 text-cream/55">
                      Le montant sera confirmé après établissement du devis sur WhatsApp.
                    </p>
                  )}
                </div>

                <button type="submit" disabled={status === "saving" || status === "saved"} className="btn btn-gold w-full py-4 text-sm">
                  {status === "saving"
                    ? quoteItems.length > 0 ? "Ouverture de WhatsApp…" : "Enregistrement de la commande…"
                    : quoteItems.length > 0 ? "Demander un devis sur WhatsApp" : "J’ai payé — envoyer ma preuve"}
                </button>

                {error && <div className="notice border-red-400/30 bg-red-400/5 text-red-100">{error}</div>}
                {status === "saved" && orderReference && (
                  <div className="notice space-y-3">
                    <p>
                      Commande enregistrée sous la référence <strong>{orderReference}</strong>. Votre paiement est
                      en attente de vérification manuelle ; la capture ne confirme pas automatiquement la commande.
                    </p>
                    <a href={whatsappUrl(whatsappMessage)} target="_blank" rel="noopener noreferrer"
                      onClick={() => clear()}
                      className="btn btn-gold inline-flex w-full justify-center py-3 text-sm">
                      <MessageCircle size={16} /> Continuer sur WhatsApp
                    </a>
                  </div>
                )}
                {status === "saved" && !orderReference && (
                  <div className="notice">Demande de devis enregistrée et message WhatsApp ouvert. Merci !</div>
                )}
              </form>
            </div>

            <aside className="space-y-6 lg:w-1/3">
              <div className="panel sticky top-24 p-7">
                <h3 className="mb-6 font-display text-xl font-semibold text-cream">Comment ça se passe ?</h3>
                <ul className="space-y-4 text-sm leading-7 text-cream/75">
                  <li className="flex items-start gap-3"><span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-gold" />1. Vous validez le panier et vos coordonnées.</li>
                  <li className="flex items-start gap-3"><span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-gold" />2. Vous réglez par Mobile Money, puis déposez la capture.</li>
                  <li className="flex items-start gap-3"><span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-gold" />3. Vous envoyez la référence sur WhatsApp ; WA FÀ-KÒ vérifie le paiement.</li>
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
