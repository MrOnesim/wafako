"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { WhatsAppIcon } from "@/components/brand-icon";
import { Reveal } from "@/components/reveal";
import type { Accessory } from "@/data/catalog";
import { buildRentalMessage, whatsappUrl } from "@/lib/whatsapp";

const eventTypes = [
  "Anniversaire",
  "Baptême",
  "Communion",
  "Buffet",
  "Cérémonie",
  "Événement professionnel",
  "Autre événement",
];

export function RentalCatalog({ accessories }: { accessories: Accessory[] }) {
  const [selected, setSelected] = useState<Accessory | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [eventDate, setEventDate] = useState("");
  const [eventType, setEventType] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [toast, setToast] = useState(false);

  useEffect(() => {
    document.body.style.overflow = selected ? "hidden" : "";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(false), 7000);
    return () => clearTimeout(timer);
  }, [toast]);

  const openRequest = (accessory: Accessory) => {
    setSelected(accessory);
    setQuantity(1);
    setEventDate("");
    setEventType("");
    setCustomerName("");
    setPhone("");
    setNotes("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selected) return;

    const payload = {
      accessorySlug: selected.slug,
      accessoryName: selected.name,
      quantity,
      eventDate,
      eventType,
      customerName,
      phone,
      notes,
    };
    const link = whatsappUrl(buildRentalMessage(payload));

    const anchor = document.createElement("a");
    anchor.href = link;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    void fetch("/api/rentals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => undefined);

    setSelected(null);
    setToast(true);
  };

  return (
    <>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {accessories.map((accessory, index) => (
          <Reveal key={accessory.slug} delay={index * 0.08} className="h-full">
            <article className="card-dark card-hover flex h-full flex-col overflow-hidden">
              <div className="image-frame image-shade relative aspect-[4/3] w-full">
                <Image
                  src={accessory.image}
                  alt={accessory.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center"
                />
                <span className="badge absolute left-4 top-4 z-10 bg-ink/75 backdrop-blur-sm">Location</span>
              </div>
              <div className="flex flex-1 flex-col p-7 lg:p-8">
                <h2 className="font-display text-2xl font-semibold text-cream">{accessory.name}</h2>
                <p className="mt-4 text-sm leading-7 text-cream/65">{accessory.description}</p>
                <ul className="mt-6 space-y-3 text-xs leading-6 text-cream/55">
                  {accessory.conditions.map((condition) => (
                    <li key={condition} className="flex gap-2">
                      <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                      {condition}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6 border-t border-cream/10">
                  <p className="text-xs font-bold uppercase tracking-wider text-gold/85 mb-4">{accessory.tariff}</p>
                  <button
                    type="button"
                    onClick={() => openRequest(accessory)}
                    className="btn btn-outline w-full"
                  >
                    Demander une location
                  </button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/90 p-0 backdrop-blur-md sm:items-center sm:p-6"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelected(null);
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="rental-dialog-title"
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-[2rem] border border-cream/15 bg-night shadow-[0_30px_100px_rgba(0,0,0,0.6)] sm:rounded-[2rem]"
            >
              <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-cream/10 bg-night/95 px-6 py-5 backdrop-blur-lg">
                <div>
                  <span className="eyebrow">Demande de location</span>
                  <h2 id="rental-dialog-title" className="font-display mt-4 text-2xl font-semibold text-cream">
                    {selected.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Fermer la demande de location"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-cream/20 text-cream hover:border-gold hover:text-gold"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5 px-6 py-7">
                <div>
                  <label htmlFor="rental-accessory" className="field-label">Accessoire souhaité</label>
                  <input id="rental-accessory" className="input opacity-80" value={selected.name} readOnly />
                </div>
                <div className="form-grid two">
                  <div>
                    <label htmlFor="rental-quantity" className="field-label">Quantité *</label>
                    <input
                      id="rental-quantity"
                      type="number"
                      min={1}
                      max={99}
                      className="input"
                      value={quantity}
                      onChange={(event) => setQuantity(Math.min(99, Math.max(1, Number(event.target.value) || 1)))}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="rental-date" className="field-label">Date d’utilisation *</label>
                    <input
                      id="rental-date"
                      type="date"
                      className="input"
                      value={eventDate}
                      onChange={(event) => setEventDate(event.target.value)}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="rental-event" className="field-label">Type d’événement *</label>
                  <select
                    id="rental-event"
                    className="select"
                    value={eventType}
                    onChange={(event) => setEventType(event.target.value)}
                    required
                  >
                    <option value="">Sélectionner un type d’événement</option>
                    {eventTypes.map((type) => <option key={type} value={type}>{type}</option>)}
                  </select>
                </div>
                <div className="form-grid two">
                  <div>
                    <label htmlFor="rental-name" className="field-label">Nom et prénom *</label>
                    <input
                      id="rental-name"
                      className="input"
                      value={customerName}
                      onChange={(event) => setCustomerName(event.target.value)}
                      placeholder="Votre nom"
                      required
                      maxLength={120}
                    />
                  </div>
                  <div>
                    <label htmlFor="rental-phone" className="field-label">Téléphone / WhatsApp *</label>
                    <input
                      id="rental-phone"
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
                  <label htmlFor="rental-notes" className="field-label">Précisions</label>
                  <textarea
                    id="rental-notes"
                    className="textarea"
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    placeholder="Lieu de l’événement, nombre d’invités, durée de location…"
                    maxLength={2000}
                  />
                </div>
                <div className="notice">
                  Tarif et disponibilité confirmés par WA FÀ-KÒ. Cette demande ne vaut pas réservation définitive.
                </div>
                <button type="submit" className="btn btn-gold w-full">
                  <WhatsAppIcon size={18} />
                  Envoyer la demande sur WhatsApp
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-1/2 z-[90] flex w-[min(92vw,32rem)] -translate-x-1/2 items-start gap-3 rounded-[2rem] border border-gold/35 bg-night p-5 shadow-2xl"
            role="status"
          >
            <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-gold" />
            <p className="text-sm leading-6 text-cream/85">
              Votre demande est prête dans WhatsApp. Merci de l’envoyer : WA FÀ-KÒ confirmera le tarif et la disponibilité.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
