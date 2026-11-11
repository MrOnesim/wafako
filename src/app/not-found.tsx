import { ArrowLeft, Home, Search } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/reveal";

export default function NotFound() {
  return (
    <section className="relative min-h-[75vh] flex items-center justify-center overflow-hidden">
      <div className="pattern-diamonds pattern-fade absolute inset-0 opacity-30" />
      <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-gold/10 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-ochre/10 blur-[130px]" />

      <div className="shell relative z-10 max-w-2xl text-center">
        <Reveal>
          <div className="mb-6">
            <span className="big-number">404</span>
          </div>
          <h1 className="font-display text-4xl font-bold text-cream mb-4">
            Cette page n’existe pas
          </h1>
          <p className="lede mx-auto mb-10 max-w-md">
            Le lien demandé est peut-être indisponible ou a changé. Revenez à l’accueil pour poursuivre la découverte de WA FÀ-KÒ.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link href="/" className="btn btn-gold">
              <Home size={17} /> Retour à l’accueil
            </Link>
            <Link href="/boissons" className="btn btn-outline">
              <Search size={17} /> Découvrir nos boissons
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
