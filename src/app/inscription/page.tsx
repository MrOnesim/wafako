"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export default function SignUpPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, password }),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result.error || "Impossible de créer le compte.");
        return;
      }

      setSuccess("Compte créé avec succès. Vous pouvez maintenant vous connecter.");
      setName("");
      setEmail("");
      setPhone("");
      setPassword("");
    } catch {
      setError("Une erreur est survenue lors de l'inscription.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
      <section className="section-space">
        <div className="shell max-w-md">
          <SectionHeading
            eyebrow="Créer un compte"
            title={<>Rejoignez <span className="text-gold">WA FÀ-KÒ</span></>}
            description="Créez votre compte pour passer des commandes, suivre leur historique et gérer vos informations."
          />
          <form onSubmit={handleSubmit} className="mt-10 space-y-4 panel p-8">
            <div>
              <label htmlFor="name" className="field-label">Nom et prénom *</label>
              <input
                id="name"
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex. : Grâce M."
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="field-label">E-mail *</label>
              <input
                id="email"
                className="input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="vous@exemple.com"
                required
              />
            </div>
            <div>
              <label htmlFor="phone" className="field-label">Téléphone / WhatsApp</label>
              <input
                id="phone"
                className="input"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+229 ..."
              />
            </div>
            <div>
              <label htmlFor="password" className="field-label">Mot de passe *</label>
              <input
                id="password"
                className="input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error && (
              <div className="notice border-red-400/30 bg-red-400/5 text-red-100">{error}</div>
            )}
            {success && (
              <div className="notice border-gold/30 bg-gold/5 text-gold">{success}</div>
            )}
            <button
              type="submit"
              className="btn btn-gold w-full"
              disabled={loading}
            >
              {loading ? "Création…" : "Créer mon compte"}
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-cream/60">
            Vous avez déjà un compte ?{" "}
            <Link href="/connexion" className="text-gold font-bold underline underline-offset-4">
              Se connecter
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
