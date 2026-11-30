"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, MapPin, Quote, Send, Star } from "lucide-react";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

type Testimonial = {
  id: number;
  name: string;
  neighborhood: string;
  eventType: string;
  rating: number;
  message: string;
  createdAt: string;
};

const eventOptions = [
  "Anniversaire",
  "Baptême",
  "Communion",
  "Buffet familial",
  "Cérémonie",
  "Coffret offert",
  "Dégustation",
];

function Stars({ value, size = 15 }: { value: number; size?: number }) {
  return (
    <span className="flex items-center gap-1" aria-label={`${value} étoiles sur 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < value ? "fill-gold text-gold" : "text-cream/25"}
        />
      ))}
    </span>
  );
}

export function Testimonials() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [eventType, setEventType] = useState("Dégustation");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const response = await fetch("/api/testimonials", { cache: "no-store" });
      const result = (await response.json()) as { ok?: boolean; testimonials?: Testimonial[] };
      if (result.ok && Array.isArray(result.testimonials)) {
        setItems(result.testimonials);
      }
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (!cancelled) void load();
    });
    return () => {
      cancelled = true;
    };
  }, [load]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setError("");
    try {
      const response = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, neighborhood, eventType, rating, message }),
      });
      const result = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Une erreur est survenue.");
      }
      setName("");
      setNeighborhood("");
      setEventType("Dégustation");
      setRating(5);
      setMessage("");
      setStatus("success");
      await load();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Une erreur est survenue.");
      setStatus("error");
    }
  };

  const averageRating = items.length
    ? items.reduce((sum, item) => sum + item.rating, 0) / items.length
    : null;

  return (
    <section id="avis" className="section-space relative scroll-mt-24 overflow-hidden border-t border-cream/10 bg-night/45">
      <div className="pattern-diamonds pattern-fade absolute inset-0 opacity-40" />
      <div className="shell relative">
        <SectionHeading
          eyebrow="Ils partagent WA FÀ-KÒ"
          title={<>Des avis qui <span className="gold-text display-italic">donnent envie</span></>}
          description="Anniversaires, baptêmes, buffets et coffrets offerts : les retours de celles et ceux qui ont célébré avec nous."
          align="center"
        />

        {items.length > 0 && (
          <Reveal delay={0.1}>
            <div className="mt-8 flex items-center justify-center gap-4">
              <div className="glass flex items-center gap-3 rounded-full px-5 py-3">
                <span className="font-display text-3xl text-gold">
                  {averageRating?.toFixed(1)}
                </span>
                <span className="flex flex-col items-start gap-1">
                  <Stars value={Math.round(averageRating ?? 0)} size={13} />
                  <span className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-cream/55">
                    {items.length} avis · Cotonou
                  </span>
                </span>
              </div>
            </div>
          </Reveal>
        )}

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
          <div className="grid gap-5 sm:grid-cols-2">
            {loading &&
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="card-dark animate-pulse p-6">
                  <div className="h-4 w-24 rounded-full bg-cream/10" />
                  <div className="mt-4 h-20 rounded-xl bg-cream/8" />
                  <div className="mt-4 h-4 w-32 rounded-full bg-cream/10" />
                </div>
              ))}
            {!loading && items.length === 0 && (
              <p className="col-span-full rounded-2xl border border-cream/10 bg-cream/5 p-8 text-center text-sm leading-7 text-cream/60">
                Soyez le premier à partager votre expérience WA FÀ-KÒ.
              </p>
            )}
            {!loading &&
              items.slice(0, 4).map((item, index) => (
                <Reveal key={item.id} delay={index * 0.07} className="h-full">
                  <figure className="card-dark card-hover flex h-full flex-col p-6">
                    <Quote size={22} className="text-gold/60" />
                    <blockquote className="mt-4 flex-1 text-sm leading-7 text-cream/75">
                      {item.message}
                    </blockquote>
                    <figcaption className="mt-5 border-t border-cream/10 pt-4">
                      <Stars value={item.rating} />
                      <p className="mt-3 text-sm font-bold text-cream">{item.name}</p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-cream/50">
                        <MapPin size={12} className="text-gold/70" />
                        {item.neighborhood} · {item.eventType}
                      </p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
          </div>

          <Reveal delay={0.12}>
            <div className="panel p-6 lg:p-7">
              <span className="eyebrow">Votre avis compte</span>
              <h3 className="font-display mt-4 text-2xl font-semibold text-cream">
                Racontez votre moment
              </h3>
              <p className="mt-2 text-sm leading-6 muted">
                Partagé en calebasse, offert en coffret ou servi en buffet : votre retour inspire les prochains.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <span className="field-label">Votre note</span>
                  <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Note sur 5">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setRating(value)}
                        onMouseEnter={() => setHoverRating(value)}
                        onMouseLeave={() => setHoverRating(0)}
                        aria-label={`${value} étoile${value > 1 ? "s" : ""}`}
                        className="transition-transform hover:scale-125"
                      >
                        <Star
                          size={26}
                          className={
                            value <= (hoverRating || rating)
                              ? "fill-gold text-gold drop-shadow-[0_0_8px_rgba(217,154,69,0.6)]"
                              : "text-cream/25"
                          }
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div className="form-grid two">
                  <div>
                    <label htmlFor="avis-name" className="field-label">Nom *</label>
                    <input
                      id="avis-name"
                      className="input"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Ex. : Grâce M."
                      required
                      maxLength={80}
                    />
                  </div>
                  <div>
                    <label htmlFor="avis-place" className="field-label">Quartier</label>
                    <input
                      id="avis-place"
                      className="input"
                      value={neighborhood}
                      onChange={(event) => setNeighborhood(event.target.value)}
                      placeholder="Ex. : Fidjrossè"
                      maxLength={120}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="avis-event" className="field-label">Occasion</label>
                  <select
                    id="avis-event"
                    className="select"
                    value={eventType}
                    onChange={(event) => setEventType(event.target.value)}
                  >
                    {eventOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="avis-message" className="field-label">Votre avis *</label>
                  <textarea
                    id="avis-message"
                    className="textarea"
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Qu’avez-vous partagé, offert ou dégusté ?"
                    required
                    minLength={12}
                    maxLength={800}
                  />
                </div>
                {status === "error" && (
                  <div className="notice border-red-400/30 bg-red-400/5 text-red-100">{error}</div>
                )}
                <button type="submit" className="btn btn-gold w-full" disabled={status === "loading"}>
                  <Send size={16} />
                  {status === "loading" ? "Publication…" : "Publier mon avis"}
                </button>
              </form>
            </div>
          </Reveal>
        </div>

        <AnimatePresence>
          {status === "success" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="fixed bottom-5 left-1/2 z-[90] flex w-[min(92vw,30rem)] -translate-x-1/2 items-start gap-3 rounded-2xl border border-gold/35 bg-night p-4 shadow-2xl"
              role="status"
            >
              <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-gold" />
              <p className="text-sm leading-6 text-cream/85">
                Merci ! Votre avis est désormais visible.{" "}
                <button type="button" onClick={() => setStatus("idle")} className="font-bold text-gold underline underline-offset-4">
                  Fermer
                </button>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
