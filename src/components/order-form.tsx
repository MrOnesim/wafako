"use client";

import { CheckCircle2, Minus, Plus, Store, Truck } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand-icon";
import { useState, type FormEvent } from "react";
import {
  buildOrderMessage,
  whatsappUrl,
  type OrderItemType,
  type ReceptionMode,
} from "@/lib/whatsapp";

type OrderFormProps = {
  itemType: OrderItemType;
  itemSlug: string;
  itemName: string;
  priceLabel: string;
  deliveryNote: string;
};

type SaveState = "idle" | "saving" | "saved" | "failed";

export function OrderForm({
  itemType,
  itemSlug,
  itemName,
  priceLabel,
  deliveryNote,
}: OrderFormProps) {
  const [receptionMode, setReceptionMode] = useState<ReceptionMode>("livraison");
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [whatsappLink, setWhatsappLink] = useState("");
  const [saveState, setSaveState] = useState<SaveState>("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const payload = {
      itemType,
      itemSlug,
      itemName,
      priceLabel,
      quantity,
      receptionMode,
      deliveryAddress,
      customerName,
      phone,
      notes,
    };
    const link = whatsappUrl(buildOrderMessage(payload));
    setWhatsappLink(link);
    setSaveState("saving");

    // Open WhatsApp immediately from the user gesture, then archive the request.
    const anchor = document.createElement("a");
    anchor.href = link;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    void fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    })
      .then((response) => setSaveState(response.ok ? "saved" : "failed"))
      .catch(() => setSaveState("failed"));
  };

  return (
    <div className="panel p-6 lg:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-cream/10 pb-6">
        <div>
          <span className="eyebrow">Commande simple</span>
          <h2 className="font-display mt-4 text-2xl font-semibold text-cream">Finaliser votre demande</h2>
          <p className="mt-2 text-sm leading-6 muted">
            Aucun paiement en ligne : votre demande est transmise à WA FÀ-KÒ, sous réserve de confirmation.
          </p>
        </div>
        <div className="rounded-2xl border border-gold/25 bg-gold/8 px-4 py-3 text-right">
          <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-gold/80">Prix affiché</p>
          <p className="mt-1 text-sm font-bold text-cream">{priceLabel}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div>
          <span className="field-label">Mode de réception</span>
          <div className="segmented" role="group" aria-label="Mode de réception">
            <button
              type="button"
              onClick={() => setReceptionMode("livraison")}
              className={`segmented-option ${receptionMode === "livraison" ? "active" : ""}`}
              aria-pressed={receptionMode === "livraison"}
            >
              <Truck size={16} /> Livraison
            </button>
            <button
              type="button"
              onClick={() => setReceptionMode("retrait")}
              className={`segmented-option ${receptionMode === "retrait" ? "active" : ""}`}
              aria-pressed={receptionMode === "retrait"}
            >
              <Store size={16} /> Retrait
            </button>
          </div>
        </div>

        <div className="form-grid two">
          <div>
            <label htmlFor="order-name" className="field-label">Nom et prénom *</label>
            <input
              id="order-name"
              className="input"
              value={customerName}
              onChange={(event) => setCustomerName(event.target.value)}
              placeholder="Votre nom"
              required
              maxLength={120}
            />
          </div>
          <div>
            <label htmlFor="order-phone" className="field-label">Téléphone / WhatsApp *</label>
            <input
              id="order-phone"
              type="tel"
              className="input"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="+229 ..."
              required
              maxLength={40}
            />
          </div>
        </div>

        <div>
          <label htmlFor="order-quantity" className="field-label">Quantité</label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setQuantity((value) => Math.max(1, value - 1))}
              aria-label="Diminuer la quantité"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-cream/20 text-cream transition-colors hover:border-gold hover:text-gold"
            >
              <Minus size={16} />
            </button>
            <input
              id="order-quantity"
              type="number"
              min={1}
              max={99}
              className="input text-center"
              value={quantity}
              onChange={(event) => setQuantity(Math.min(99, Math.max(1, Number(event.target.value) || 1)))}
              required
            />
            <button
              type="button"
              onClick={() => setQuantity((value) => Math.min(99, value + 1))}
              aria-label="Augmenter la quantité"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-cream/20 text-cream transition-colors hover:border-gold hover:text-gold"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>

        {receptionMode === "livraison" ? (
          <div>
            <label htmlFor="order-address" className="field-label">Quartier ou adresse de livraison *</label>
            <input
              id="order-address"
              className="input"
              value={deliveryAddress}
              onChange={(event) => setDeliveryAddress(event.target.value)}
              placeholder="Ex. : Haie Vive, Cotonou"
              required
              maxLength={500}
            />
            <p className="mt-2 text-xs leading-5 text-cream/50">{deliveryNote}</p>
          </div>
        ) : (
          <div className="notice">
            Retrait personnel à Cotonou, sur rendez-vous. Le point exact et l’horaire vous seront confirmés par WA FÀ-KÒ.
          </div>
        )}

        <div>
          <label htmlFor="order-notes" className="field-label">Informations complémentaires</label>
          <textarea
            id="order-notes"
            className="textarea"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Date souhaitée, message à joindre au coffret, précisions sur la livraison…"
            maxLength={2000}
          />
        </div>

        <button type="submit" className="btn btn-gold w-full text-sm">
          <WhatsAppIcon size={18} />
          Commander sur WhatsApp
        </button>
        <p className="text-center text-xs leading-5 text-cream/45">
          En envoyant votre demande, vous acceptez d’être recontacté par WA FÀ-KÒ. Voir la{" "}
          <a href="/confidentialite" className="text-gold underline underline-offset-4">politique de confidentialité</a>.
        </p>
      </form>

      {whatsappLink && (
        <div className="mt-6 rounded-2xl border border-gold/25 bg-gold/8 p-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-gold" />
            <div className="text-sm leading-6 text-cream/80">
              <p className="font-bold text-cream">Votre message de commande est prêt sur WhatsApp.</p>
              <p className="mt-1">
                {saveState === "saving" && "Enregistrement de votre demande en cours…"}
                {saveState === "saved" && "Demande également enregistrée auprès de WA FÀ-KÒ. Merci de bien l’envoyer dans la conversation WhatsApp."}
                {saveState === "failed" && "La conversation WhatsApp est ouverte. Merci de bien envoyer le message : l’archivage automatique n’a pas abouti."}
              </p>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="link-line mt-3">
                Rouvrir la conversation WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
