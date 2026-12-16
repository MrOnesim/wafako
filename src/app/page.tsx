import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { HeroSlideshow } from "@/components/hero-slideshow";
import { JoySticker } from "@/components/joy-sticker";
import { ParallaxImage, ScrollRevealText, StickyStory } from "@/components/motion-kit";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Testimonials } from "@/components/testimonials";
import { VideoPlayer } from "@/components/video-player";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { brand, drinks } from "@/data/catalog";
import { galleryItems, videoSources } from "@/data/gallery";
import { buildGeneralMessage } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: { absolute: "WA FÀ-KÒ — Boissons traditionnelles à Cotonou" },
  description:
    "WA FÀ-KÒ valorise les boissons traditionnelles béninoises à Cotonou : Atan tchéké, Tchakpalo vivi, Tchoukoutou boss, coffrets XWÉ FÀ et prestations événementielles. Commandez en ligne.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "WA FÀ-KÒ — La tradition dans chaque dégustation",
    description: brand.tagline,
    url: "/",
    images: [
      {
        url: "/images/Hero/hero-image.jpg",
        width: 1200,
        height: 630,
        alt: "Univers des boissons traditionnelles WA FÀ-KÒ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WA FÀ-KÒ — La tradition dans chaque dégustation",
    description: "Boissons traditionnelles, coffrets XWÉ FÀ et prestations événementielles à Cotonou, Bénin.",
    images: ["/images/Hero/hero-image.jpg"],
  },
};

const storyChapters: Parameters<typeof StickyStory>[0]["chapters"] = [
  {
    id: "geste",
    eyebrow: "Le geste",
    title: "Des recettes qui se transmettent",
    text: "Derrière chaque dégustation, il y a un geste appris, répété et transmis. WA FÀ-KÒ le porte avec fierté, à Cotonou et au-delà.",
    image: "/images/Hero/gallery-accessoire-2.jpg",
    imageAlt: "Préparation d’une boisson traditionnelle WA FÀ-KÒ",
    imageAspect: "portrait",
  },
  {
    id: "matiere",
    eyebrow: "La matière",
    title: "L’artisanat au service du partage",
    text: "Calebasses, terre cuite et présentations soignées : les accessoires font partie intégrante de l’expérience, pas un simple décor.",
    image: "/images/1000604774.jpg",
    imageAlt: "Partage d’une boisson traditionnelle dans des calebasses",
    imageAspect: "landscape",
  },
  {
    id: "partage",
    eyebrow: "Le partage",
    title: "Une table, une histoire, un souvenir",
    text: "Anniversaires, cérémonies, dîners entre amis : nos boissons et nos coffrets donnent une place à la tradition dans vos grands moments.",
    image: "/images/Hero/hero-image.jpg",
    imageAlt: "Table de fête avec les boissons WA FÀ-KÒ",
    imageAspect: "landscape",
  },
];

const eventHighlights = galleryItems
  .filter(
    (item, index, items) =>
      items.findIndex((candidate) => candidate.category === item.category) === index,
  )
  .slice(0, 3);

export default function HomePage() {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: brand.name,
    image: `${process.env.NEXT_PUBLIC_SITE_URL || "https://wa-fa-ko-website.vercel.app"}/logo.jpeg`,
    telephone: brand.phoneDisplay,
    email: brand.email,
    slogan: brand.signature,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Cotonou",
      addressCountry: "BJ",
    },
    areaServed: "Cotonou, Bénin",
    priceRange: "Sur devis",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />

      {/* ═══════════ HERO — DIAPORAMA PLEINE PAGE ═══════════ */}
      <section className="hero-slideshow-section relative isolate flex min-h-[calc(100svh-4.75rem)] items-center overflow-hidden md:min-h-[calc(100svh-7rem)]">
        <HeroSlideshow
          images={[
            "/images/Hero/hero-image.jpg",
            "/images/Hero/WhatsApp Image 2026-11-08 at 09.43.52 (2).jpeg",
            "/images/Hero/WhatsApp Image 2026-11-08 at 09.43.53 (1).jpeg",
            "/images/Hero/WhatsApp Image 2026-11-08 at 09.43.54.jpeg",
            "/images/Hero/gallery-accessoire-2.jpg",
            "/images/Hero/gallery-coffret-1.jpg",
          ]}
          interval={5500}
          overlayClassName="home-hero-overlay"
          imageClassName="home-hero-image"
        />

        <div className="shell relative z-10 grid min-h-[calc(100svh-4.75rem)] grid-cols-1 items-start justify-start py-9 text-left sm:py-12 md:min-h-[calc(100svh-7rem)] md:grid-cols-[minmax(0,1.35fr)_minmax(15rem,0.65fr)] md:items-center md:justify-center md:gap-8 md:py-14 md:text-left lg:grid-cols-[minmax(0,1.4fr)_minmax(20rem,0.6fr)] lg:gap-14 lg:py-16">
          <div className="mx-0 w-full max-w-[25rem] md:max-w-[54rem]">
            <Reveal>
              <div className="inline-flex items-center gap-3 rounded-full border border-cream/25 bg-ink/35 px-4 py-2 text-[0.62rem] font-extrabold uppercase tracking-[0.2em] text-cream/90 backdrop-blur-md sm:text-[0.68rem]">
                <MapPin size={15} className="text-gold" />
                Cotonou · Bénin
              </div>
            </Reveal>

            <h1 className="display-title mt-5 text-[clamp(2rem,8vw,3.8rem)] leading-[0.98] text-cream text-balance md:mt-6 md:text-[clamp(2.3rem,5.2vw,4.75rem)]">
              <span className="block md:hidden">
                <ScrollRevealText
                  as="span"
                  text="Avec"
                  className="display-italic block text-[0.78em] leading-none"
                />
                <ScrollRevealText
                  as="span"
                  text="WA FÀ-KÔ"
                  className="mt-1 block text-[clamp(2.8rem,12vw,4.2rem)] leading-[0.92] text-gold"
                  wordClassName="text-gold"
                />
                <span className="display-italic mt-2 block text-[clamp(1.45rem,6.6vw,2.1rem)] leading-[1.08]">
                  <ScrollRevealText as="span" text="Un instant de plaisir," />
                  <br />
                  <ScrollRevealText as="span" text="une tradition préservée." />{" "}
                  <JoySticker />
                </span>
              </span>
              <span className="hidden md:block">
                <span className="block text-[0.9em]">
                  <ScrollRevealText as="span" text="Avec" />{" "}
                  <ScrollRevealText
                    as="span"
                    text="WA FÀ-KÔ"
                    className="text-gold"
                    wordClassName="text-gold"
                  />
                  ,{" "}
                  <ScrollRevealText
                    as="span"
                    text="un instant de plaisir, une tradition préservée."
                  />{" "}
                  <JoySticker />
                </span>
                <ScrollRevealText
                  as="span"
                  text="Partagez nos saveurs."
                  className="display-italic mt-3 block text-[0.78em] md:text-[1em]"
                  wordClassName="text-gold"
                  delay={0.12}
                />
              </span>
            </h1>

            <Reveal delay={0.28}>
              <p className="lede mt-4 max-w-[38rem] text-[0.98rem] sm:text-lg md:mt-6">
                Des boissons traditionnelles béninoises, préparées avec soin et pensées pour vos tablées,
                vos cadeaux et vos moments de fête.
              </p>
            </Reveal>

            <Reveal delay={0.36}>
              <div className="mt-6 flex flex-col items-start justify-start gap-3 md:mt-7 md:flex-row md:justify-start">
                <Link href="/boissons" className="btn btn-gold inline-flex w-full max-w-[20rem] items-center justify-center gap-2">
                  <ShoppingBag size={18} /> Découvrir les boissons
                </Link>
                <Link href="/xwe-fa" className="btn btn-outline home-hero-desktop-link items-center gap-2">
                  XWÉ FÀ <ArrowRight size={18} />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.44}>
              <div className="mt-6 grid max-w-[22rem] grid-cols-2 items-center gap-3 border-t border-cream/20 pt-4 text-[0.68rem] font-bold text-cream/75 md:mt-7 md:flex md:max-w-none md:flex-wrap md:gap-x-6 md:gap-y-3 md:border-0 md:pt-0 md:text-xs">
                <span className="inline-flex items-center gap-2"><ShieldCheck size={19} className="shrink-0 text-gold" /> Paiement sécurisé</span>
                <span className="inline-flex items-center gap-2 border-l border-cream/20 pl-3 md:border-0 md:pl-0"><Truck size={19} className="shrink-0 text-gold" /> Livraison à Cotonou</span>
              </div>
            </Reveal>

            <Reveal delay={0.5}>
              <Link href="/xwe-fa" className="btn btn-outline home-hero-mobile-link mt-5 w-full max-w-[13rem] items-center justify-center gap-2">
                XWÉ FÀ <ArrowRight size={18} />
              </Link>
            </Reveal>
          </div>

          <div className="mx-auto mt-10 hidden w-full max-w-[22rem] md:mt-0 md:block lg:max-w-[26rem]">
            <Link
              href="/xwe-fa"
              className="group relative isolate flex aspect-[4/5] w-full flex-col justify-end overflow-hidden rounded-[1.75rem] border border-gold/35 bg-ink text-left shadow-[0_24px_70px_rgba(0,0,0,0.4)] transition-transform duration-500 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <Image
                src="/images/Hero/xwe-fa.jpeg"
                alt=""
                fill
                sizes="(max-width: 1023px) 36vw, 26rem"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/65 to-ink/5" />
              <div className="relative z-10 p-6 lg:p-8">
                <span className="eyebrow">La collection</span>
                <h2 className="display-title mt-3 text-4xl text-cream lg:text-5xl">
                  XWÉ FÀ
                </h2>
                <p className="mt-3 max-w-xs text-sm leading-6 text-cream/75 lg:text-base">
                  Des coffrets pensés pour soi, à deux ou à partager.
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-gold">
                  Explorer les coffrets
                  <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════ NOTRE HISTOIRE ═══════════ */}
      <section className="bg-ink">
        <div className="shell pt-16 text-center lg:pt-20">
          <span className="eyebrow eyebrow-center">Notre histoire</span>
          <h2 className="display-title mx-auto mt-5 max-w-4xl text-[clamp(2rem,4.5vw,3.8rem)] text-cream text-balance">
            Un patrimoine vivant, <span className="display-italic text-gold">à transmettre</span>
          </h2>
        </div>
        <StickyStory chapters={storyChapters} className="mt-8" />
      </section>

      {/* ═══════════ VIDÉO DE PRÉSENTATION ═══════════ */}
      <section className="relative overflow-hidden border-y border-cream/10 bg-night/70">
        <div className="shell relative z-10 py-16 lg:py-20">
          <SectionHeading
            eyebrow="Présentation WA FÀ-KÒ"
            title={<>Découvrez WA FÀ-KÒ <span className="gold-text display-italic">en images</span></>}
            align="center"
          />
          <Reveal delay={0.1}>
            <div className="hero-frame relative mx-auto mt-9 max-w-4xl overflow-hidden rounded-[2rem] border border-gold/25 shadow-[0_35px_90px_rgba(0,0,0,0.55)]">
              <VideoPlayer
                sources={videoSources}
                overlayClassName="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent"
                muted={false}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════ BOISSONS À DÉCOUVRIR ═══════════ */}
      <section className="section-space relative overflow-hidden bg-ink">
        <div className="shell">
          <SectionHeading
            eyebrow="Nos boissons"
            title={<>Les saveurs à <span className="gold-text display-italic">découvrir</span></>}
            description="Trois boissons traditionnelles béninoises à savourer."
            action={
              <Link href="/boissons" className="btn btn-outline">
                Toutes les boissons <ArrowRight size={16} />
              </Link>
            }
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {drinks.slice(0, 3).map((drink, index) => (
              <Reveal key={drink.slug} delay={index * 0.08}>
                <Link
                  href={`/boissons/${drink.slug}`}
                  className="image-frame image-shade card-hover group relative block aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-cream/10"
                >
                  <Image
                    src={drink.image}
                    alt={drink.imageAlt}
                    fill
                    sizes="(max-width: 768px) 90vw, 33vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.2em] text-gold">
                      {drink.subtitle}
                    </p>
                    <h3 className="font-display mt-1.5 text-2xl text-cream">{drink.name}</h3>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-gold">
                      Découvrir <ArrowRight size={15} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ NOS RÉALISATIONS ═══════════ */}
      <section className="section-space relative overflow-hidden bg-night/60">
        <div className="shell">
          <SectionHeading
            eyebrow="Nos calebasses"
            title={<>Nos réalisations <span className="gold-text display-italic">en images</span></>}
            description="Quelques souvenirs de vos événements et moments partagés."
            action={
              <Link href="/galerie" className="btn btn-outline">
                Voir toutes les réalisations <ArrowRight size={16} />
              </Link>
            }
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {eventHighlights.map((item, index) => (
              <Reveal key={item.category} delay={index * 0.08}>
                <Link
                  href="/galerie"
                  className="image-frame image-shade card-hover group relative block aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-cream/10"
                >
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 90vw, 33vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
                  <h3 className="font-display absolute inset-x-0 bottom-0 p-6 text-2xl text-cream">
                    {item.categoryLabel}
                  </h3>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      {/* ═══════════ CTA FINAL — SIGNATURE ═══════════ */}
      <section className="relative isolate overflow-hidden bg-ink py-28 lg:py-40">
        <div className="shell">
          <div className="hero-frame relative overflow-hidden rounded-[2.25rem] border border-gold/30 shadow-[0_35px_90px_rgba(0,0,0,0.55)]">
            <div className="absolute inset-0">
              <ParallaxImage
                src="/images/Hero/hero-image.jpg"
                alt="Coffret Célébration WA FÀ-KÒ pour vos événements"
                className="h-full w-full"
                sizes="100vw"
                speed={0.14}
                overlayClassName="bg-gradient-to-r from-ink/98 via-ink/92 to-ink/80"
              />
            </div>
            <div className="grain pointer-events-none absolute inset-0" />
            <div className="relative mx-auto max-w-4xl px-8 py-24 text-center md:px-16 md:py-32">
              <span className="eyebrow eyebrow-center">Parlons de votre projet</span>
              <h2 className="display-title mt-8 text-[clamp(3rem,8vw,7rem)] text-cream text-balance">
                La tradition, <span className="gold-text display-italic">partagée avec vous</span>
              </h2>
              <div className="mt-12 flex justify-center">
                <WhatsAppLink
                  message={buildGeneralMessage("vos boissons, coffrets XWÉ FÀ et prestations")}
                  label="Nous écrire sur WhatsApp"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
