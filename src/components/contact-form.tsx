"use client";

import { CheckCircle2, Send } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand-icon";
import { useState, type FormEvent } from "react";
import { buildContactMessage, whatsappUrl } from "@/lib/whatsapp";

const subjects = [
  "Commande de boissons",
  "Commande de coffret",
  "Prestation événementielle",
  "Location d’accessoires",
  "Livraison et retrait",
  "Partenariat",
  "Autre demande",
];

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [whatsappLink, setWhatsappLink] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setError("");

    const payload = { name, phone, email, subject, message };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Une erreur est survenue.");
      }
      setWhatsappLink(whatsappUrl(buildContactMessage(payload)));
      setStatus("success");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Une erreur est survenue.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="panel flex min-h-[28rem] flex-col items-center justify-center p-8 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full border border-gold/35 bg-gold/10 text-gold">
          <CheckCircle2 size={30} />
        </span>
        <h2 className="font-display mt-6 text-3xl font-semibold text-cream">Message bien reçu</h2>
        <p className="lede mt-4 max-w-md">
          Merci {name}. Votre demande a été transmise à WA FÀ-KÒ, qui vous recontactera avec les informations demandées.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
            <WhatsAppIcon size={17} /> Continuer sur WhatsApp
          </a>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              setName("");
              setPhone("");
              setEmail("");
              setSubject("");
              setMessage("");
              setStatus("idle");
            }}
          >
            Envoyer un autre message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="panel space-y-5 p-6 lg:p-8">
      <div className="form-grid two">
        <div>
          <label htmlFor="contact-name" className="field-label">Nom et prénom *</label>
          <input
            id="contact-name"
            className="input"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Votre nom"
            required
            maxLength={120}
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="field-label">Numéro de téléphone *</label>
          <input
            id="contact-phone"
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
      <div className="form-grid two">
        <div>
          <label htmlFor="contact-email" className="field-label">Adresse e-mail *</label>
          <input
            id="contact-email"
            type="email"
            className="input"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="vous@exemple.com"
            required
            maxLength={180}
          />
        </div>
        <div>
          <label htmlFor="contact-subject" className="field-label">Sujet *</label>
          <select
            id="contact-subject"
            className="select"
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            required
          >
            <option value="">Choisir un sujet</option>
            {subjects.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="contact-message" className="field-label">Message *</label>
        <textarea
          id="contact-message"
          className="textarea"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Décrivez votre besoin, votre événement ou votre demande…"
          required
          minLength={10}
          maxLength={3000}
        />
      </div>
      {status === "error" && (
        <div className="notice border-red-400/30 bg-red-400/5 text-red-100">{error}</div>
      )}
      <button type="submit" className="btn btn-gold w-full" disabled={status === "loading"}>
        <Send size={17} />
        {status === "loading" ? "Envoi en cours…" : "Envoyer le message"}
      </button>
      <p className="text-center text-xs leading-5 text-cream/45">
        Vos informations servent uniquement à répondre à votre demande. Consultez notre{" "}
        <a href="/confidentialite" className="text-gold underline underline-offset-4">politique de confidentialité</a>.
      </p>
    </form>
  );
}
