"use client";

import { useState, type FormEvent } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("E-mail ou mot de passe incorrect.");
      } else {
        window.location.href = "/compte";
      }
    } catch {
      setError("Une erreur est survenue lors de la connexion.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
      <section className="section-space">
        <div className="shell max-w-md">
          <SectionHeading
            eyebrow="Connexion"
            title={<>Bienvenue <span className="text-gold">de retour</span></>}
            description="Connectez-vous à votre compte WA FÀ-KÒ pour suivre vos commandes et gérer vos informations."
          />
          <form onSubmit={handleSubmit} className="mt-10 space-y-4 panel p-8">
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
            <button
              type="submit"
              className="btn btn-gold w-full"
              disabled={loading}
            >
              {loading ? "Connexion…" : "Se connecter"}
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-cream/60">
            Vous n’avez pas encore de compte ?{" "}
            <Link href="/inscription" className="text-gold font-bold underline underline-offset-4">
              Créez votre compte
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
