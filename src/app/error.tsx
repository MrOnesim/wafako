"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      <div className="pattern-diamonds pattern-fade absolute inset-0 opacity-30" />
      <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-gold/10 blur-[130px]" />
      <div className="shell relative z-10 max-w-xl text-center">
        <h1 className="font-display text-4xl font-bold text-cream mb-4">Une erreur est survenue</h1>
        <p className="lede mx-auto mb-10 max-w-md">
          Nous n’avons pas pu afficher cette page. Réessayez dans un instant, ou revenez à l’accueil.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <button type="button" onClick={reset} className="btn btn-gold">
            Réessayer
          </button>
          <a href="/" className="btn btn-outline">
            Retour à l’accueil
          </a>
        </div>
      </div>
    </section>
  );
}
