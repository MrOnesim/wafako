import type { Metadata } from "next";
import { ArrowRight, Camera } from "lucide-react";
import Link from "next/link";
import { GalleryExplorer } from "@/components/gallery-explorer";
import { MarqueeBand } from "@/components/marquee-band";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { galleryCategories, galleryItems } from "@/data/gallery";

export const metadata: Metadata = {
  title: "Nos calebasses — Nos réalisations WA FÀ-KÒ",
  description:
    "Revivez les réalisations WA FÀ-KÒ : NONVITCHA, Elle mérite tout, Gala de bénédiction, Brunch culturel et autres événements.",
  alternates: { canonical: "/galerie" },
  openGraph: {
    title: "Nos calebasses — Nos réalisations | WA FÀ-KÒ",
    description: "Les images des célébrations et événements accompagnés par WA FÀ-KÒ.",
    url: "/galerie",
    images: ["/images/Hero/hero-image.jpg"],
  },
};

export default function GaleriePage() {
  return (
    <>
      <PageHero
        eyebrow="Nos calebasses · Nos réalisations"
        title={
          <>
            Des moments <span className="gold-text display-italic">qui nous rassemblent</span>
          </>
        }
        description="Découvrez en images NONVITCHA, Elle mérite tout, le Gala de bénédiction, le Brunch culturel et nos autres réalisations."
        image="/images/Hero/hero-image.jpg"
        imageAlt="Un moment de partage WA FÀ-KÒ à Cotonou"
        breadcrumbs={[{ label: "Accueil", href: "/" }, { label: "Nos calebasses" }]}
        stats={[
          { value: String(galleryItems.length).padStart(2, "0"), label: "Photos" },
          { value: String(galleryCategories.length - 1).padStart(2, "0"), label: "Albums" },
          { value: "Cotonou", label: "Bénin" },
        ]}
        actions={
          <>
            <a href="#explorer" className="btn btn-gold">
              <Camera size={16} /> Explorer nos réalisations
            </a>
            <Link href="/prestations" className="btn btn-outline">
              Organiser un événement <ArrowRight size={16} />
            </Link>
          </>
        }
      />
      <MarqueeBand items={["NONVITCHA", "Elle mérite tout", "Gala de bénédiction", "Brunch culturel", "Autres"]} />

      <section id="explorer" className="section-space scroll-mt-24 relative overflow-hidden">
        <div className="pattern-diamonds pattern-fade absolute inset-0 opacity-35" />
        <div className="shell">
          <Reveal>
            <GalleryExplorer />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-10 text-center text-xs leading-6 text-cream/45">
              Retrouvez les moments marquants de nos événements et réalisations.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-light relative overflow-hidden border-t border-cocoa/10 pb-28">
        <div className="pattern-diamonds-dark pattern-fade absolute inset-0 opacity-50" />
        <div className="shell relative">
          <Reveal className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="eyebrow eyebrow-dark">Votre événement mérite sa place</span>
              <h2 className="display-title mt-5 text-[clamp(2.2rem,4.5vw,3.6rem)] text-heading">
                Créons votre prochaine réalisation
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
    </>
  );
}
