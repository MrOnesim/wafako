import type { Metadata } from "next";
import { ArrowRight, Camera } from "lucide-react";
import Link from "next/link";
import { GalleryExplorer } from "@/components/gallery-explorer";
import { MarqueeBand } from "@/components/marquee-band";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { galleryItems } from "@/data/gallery";

export const metadata: Metadata = {
  title: "Galerie — Boissons, coffrets et événements",
  description:
    "Galerie photos WA FÀ-KÒ : boissons traditionnelles, coffrets signatures, accessoires artisanaux et moments de célébration à Cotonou, Bénin.",
  alternates: { canonical: "/galerie" },
  openGraph: {
    title: "Galerie | WA FÀ-KÒ",
    description: "Boissons, coffrets, accessoires et événements : l’univers WA FÀ-KÒ en images.",
    url: "/galerie",
    images: ["/images/hero-image.jpg"],
  },
};

export default function GaleriePage() {
  const eventCount = galleryItems.filter((item) => item.category === "evenements").length;

  return (
    <>
      <PageHero
        eyebrow="En images · Cotonou"
        title={
          <>
            La galerie des <span className="gold-text display-italic">moments partagés</span>
          </>
        }
        description="Boissons, coffrets, accessoires artisanaux et instants de célébration : parcourez l’univers WA FÀ-KÒ, filtrez par thème et cliquez pour agrandir."
        image="/images/coffret-celebration.jpg"
        imageAlt="Coffret Célébration WA FÀ-KÒ entouré de calebasses"
        breadcrumbs={[{ label: "Accueil", href: "/" }, { label: "Galerie" }]}
        stats={[
          { value: String(galleryItems.length).padStart(2, "0"), label: "Photos" },
          { value: String(eventCount).padStart(2, "0"), label: "Événements" },
          { value: "04", label: "Thèmes" },
        ]}
        actions={
          <>
            <a href="#explorer" className="btn btn-gold">
              <Camera size={16} /> Explorer la galerie
            </a>
            <Link href="/coffrets" className="btn btn-outline">
              Commander un coffret <ArrowRight size={16} />
            </Link>
          </>
        }
      />
      <MarqueeBand
        items={["Boissons", "Coffrets", "Événements", "Accessoires", "Cotonou · Bénin"]}
      />

      <section id="explorer" className="section-space scroll-mt-24 relative overflow-hidden">
        <div className="pattern-diamonds pattern-fade absolute inset-0 opacity-35" />
        <div className="shell">
          <Reveal>
            <GalleryExplorer />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-10 text-center text-xs leading-6 text-cream/45">
              Photographies de la maison WA FÀ-KÒ et visuels d’ambiance événementielle (crédits indiqués
              sous chaque image). Vos propres photos d’événements seront ajoutées après vos célébrations.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-light relative overflow-hidden border-t border-[#3a2416]/10 pb-28">
        <div className="pattern-diamonds-dark pattern-fade absolute inset-0 opacity-50" />
        <div className="shell relative">
          <Reveal className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="eyebrow eyebrow-dark">Votre événement mérite ce décor</span>
              <h2 className="display-title mt-5 text-[clamp(2.2rem,4.5vw,3.6rem)] text-[#26160c]">
                Créons votre prochain moment
              </h2>
              <p className="lede-dark mt-4 max-w-xl">
                Prestations, location d’accessoires et coffrets : WA FÀ-KÒ habille vos célébrations.
              </p>
            </div>
            <Link href="/a-propos#prestations" className="btn btn-dark">
              Voir les prestations <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section-space-sm relative overflow-hidden border-t border-cream/10 bg-night/60">
        <div className="pattern-diamonds pattern-fade absolute inset-0 opacity-35" />
        <div className="shell relative z-10">
          <Reveal className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="eyebrow">Votre événement mérite ce décor</span>
              <h2 className="display-title mt-5 text-[clamp(2.2rem,4.5vw,3.6rem)] text-cream">
                Créons votre prochain moment
              </h2>
              <p className="lede mt-4 max-w-xl">
                Prestations, location d’accessoires et coffrets : WA FÀ-KÒ habille vos célébrations.
              </p>
            </div>
            <Link href="/a-propos#prestations" className="btn btn-gold">
              Voir les prestations <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
