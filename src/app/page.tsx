import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CreditCard,
  MapPin,
  MessageCircle,
  PackageOpen,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Truck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { HeroSlideshow } from "@/components/hero-slideshow";
import { ParallaxImage, ScrollRevealText, StickyStory } from "@/components/motion-kit";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Testimonials } from "@/components/testimonials";
import { VideoPlayer } from "@/components/video-player";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { brand } from "@/data/catalog";
import { videoSources } from "@/data/gallery";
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

const storyChapters = [
  {
    id: "geste",
    eyebrow: "Le geste",
    title: "Des recettes qui se transmettent",
    text: "Derrière chaque dégustation, il y a un geste appris, répété et transmis. WA FÀ-KÒ le porte avec fierté, à Cotonou et au-delà.",
    image: "/images/Hero/gallery-accessoire-2.jpg",
    imageAlt: "Préparation d’une boisson traditionnelle WA FÀ-KÒ",
  },
  {
    id: "matiere",
    eyebrow: "La matière",
    title: "L’artisanat au service du partage",
    text: "Calebasses, terre cuite et présentations soignées : les accessoires font partie intégrante de l’expérience, pas un simple décor.",
    image: "/images/Hero/gallery-accessoire-2.jpg",
    imageAlt: "Accessoires en terre cuite WA FÀ-KÒ",
  },
  {
    id: "partage",
    eyebrow: "Le partage",
    title: "Une table, une histoire, un souvenir",
    text: "Anniversaires, cérémonies, dîners entre amis : nos boissons et nos coffrets donnent une place à la tradition dans vos grands moments.",
    image: "/images/Hero/hero-image.jpg",
    imageAlt: "Table de fête avec les boissons WA FÀ-KÒ",
  },
];

const moments = [
  { image: "/images/Boissons/Atan.jpeg", label: "Douceur", title: "Atan tchéké" },
  { image: "/images/Boissons/Tchakpalo.jpeg", label: "Fraîcheur", title: "Tchakpalo vivi" },
  { image: "/images/Boissons/Tchoukoutou.jpeg", label: "Caractère", title: "Tchoukoutou boss" },
  { image: "/images/Hero/gallery-coffret-1.jpg", label: "À offrir", title: "Coffrets XWÉ FÀ" },
];

export default function HomePage() {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: brand.name,
    image: `${process.env.NEXT_PUBLIC_SITE_URL || "https://wa-fa-ko-website.vercel.app"}/images/logo-officiel.png`,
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
                />
              </span>
              <ScrollRevealText
                as="span"
                text="Partagez nos saveurs."
                className="display-italic mt-3 block text-[0.78em] md:text-[1em]"
                wordClassName="text-gold"
                delay={0.12}
              />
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

      {/* ═══════════ RÉCIT EN SCROLL COLLANT ═══════════ */}
      <div className="bg-ink">
        <div className="shell pt-20 text-center lg:pt-28">
          <span className="eyebrow eyebrow-center">Notre histoire</span>
          <h2 className="display-title mx-auto mt-6 max-w-4xl text-[clamp(2.4rem,5.5vw,4.6rem)] text-cream text-balance">
            Un patrimoine vivant, <span className="display-italic text-gold">à transmettre</span>
          </h2>
        </div>
        <StickyStory chapters={storyChapters} className="mt-10" />
      </div>

      {/* ═══════════ XWÉ FÀ — IMAGE EN PARALLAXE ═══════════ */}
      <section className="relative isolate flex min-h-[85vh] items-center overflow-hidden border-y border-gold/20">
        <div className="big-number-architecture pointer-events-none absolute right-[6%] top-8 hidden lg:block" aria-hidden="true">04</div>
        <div className="absolute inset-0">
          <ParallaxImage
            src="/images/Hero/gallery-coffret-1.jpg"
            alt="Univers XWÉ FÀ — coffrets WA FÀ-KÒ"
            className="h-full w-full"
            sizes="100vw"
            speed={0.24}
            overlayClassName="bg-gradient-to-r from-ink via-ink/85 to-ink/25"
          />
        </div>
        <div className="shell relative z-10 py-28">
          <div className="max-w-2xl">
            <Reveal>
              <span className="eyebrow">La collection XWÉ FÀ</span>
            </Reveal>
            <h2 className="display-title mt-6 text-[clamp(3rem,8vw,7rem)] leading-[0.92] text-cream">
              <ScrollRevealText as="span" text="Une autre façon de" className="block" />
              <ScrollRevealText
                as="span"
                text="célébrer ce qui fait notre richesse."
                className="gold-text display-italic block"
                delay={0.15}
              />
            </h2>
            <Reveal delay={0.2}>
              <p className="lede mt-7 max-w-xl">
                Parce que chaque moment mérite une expérience particulière, WEFA se décline en quatre formules :
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href="/xwe-fa" className="btn btn-gold inline-flex items-center gap-2">
                  Entrer dans XWÉ FÀ <ArrowUpRight size={18} />
                </Link>
                <Link href="/xwe-fa/coffret-couple" className="btn btn-outline">
                  Voir le Coffret Couple
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════════ GALERIE ═══════════ */}
      <section className="section-space relative overflow-hidden bg-ink">
        <div className="pattern-diamonds pattern-fade pointer-events-none absolute inset-0 opacity-25" />
        <div className="shell relative">
          <SectionHeading
            eyebrow="Nos calebasses"
            title={<>Des moments qui <span className="gold-text display-italic">se partagent</span></>}
            description="Calebasses, terre cuite, coffrets et tables de fête : un aperçu de l’univers WA FÀ-KÒ."
            action={
              <Link href="/galerie" className="btn btn-outline">
                Nos réalisations <ArrowRight size={16} />
              </Link>
            }
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {moments.map((moment, index) => (
              <Reveal key={moment.title} delay={index * 0.08}>
                <figure className="image-frame image-shade card-hover group relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-cream/10">
                  <Image
                    src={moment.image}
                    alt={moment.title}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover object-center"
                  />
                  <figcaption className="absolute inset-0 z-20 flex flex-col justify-end bg-gradient-to-t from-ink/92 via-ink/25 to-transparent p-6">
                    <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.2em] text-gold">
                      {moment.label}
                    </p>
                    <p className="font-display mt-1.5 text-xl text-cream">{moment.title}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ VIDÉO — LECTURE À LA DEMANDE ═══════════ */}
      <section className="relative overflow-hidden border-y border-cream/10 bg-night/70">
        <div className="shell relative z-10 py-24 lg:py-28">
          <Reveal>
            <div className="mx-auto max-w-4xl text-center">
              <span className="eyebrow eyebrow-center">Présentation WA FÀ-KÒ</span>
              <h2 className="display-title mt-6 text-[clamp(2.4rem,5vw,4rem)] text-cream text-balance">
                Découvrez <span className="gold-text display-italic">WA FÀ-KÒ en mouvement</span>
              </h2>
              <p className="lede mx-auto mt-6 max-w-xl">
                Une vidéo de présentation, à lancer quand vous le souhaitez : notre maison, nos boissons, nos
                coffrets et l’art du partage à Cotonou.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="hero-frame relative mx-auto mt-14 max-w-4xl overflow-hidden rounded-[2rem] border border-gold/25 shadow-[0_35px_90px_rgba(0,0,0,0.55)]">
              <VideoPlayer
                sources={videoSources as Array<{ src: string; type: string }>}
                overlayClassName="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent"
                muted={false}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════ COMMANDE DIRECTE + MOYENS DE PAIEMENT ═══════════ */}
      <section className="section-space relative overflow-hidden bg-ink">
        <div className="shell">
          <SectionHeading
            eyebrow="Commande directe"
            title={<>Votre commande, <span className="gold-text display-italic">en quelques gestes</span></>}
            description="Choisissez vos boissons et vos coffrets, remplissez vos coordonnées, puis réglez en ligne ou confirmez sur WhatsApp."
            align="center"
          />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: ShoppingBag,
                step: "01",
                title: "Composez votre panier",
                text: "Ajoutez des boissons au litre ou un coffret XWÉ FÀ depuis sa fiche. Les quantités se gèrent en un clic.",
              },
              {
                icon: CreditCard,
                step: "02",
                title: "Choisissez votre paiement",
                text: "Réglez par carte bancaire ou mobile money avec Fedapay, ou demandez une confirmation WhatsApp.",
              },
              {
                icon: Truck,
                step: "03",
                title: "Recevez ou retirez",
                text: "Livraison à Cotonou et dans les environs, ou retrait sur rendez-vous. L’équipe confirme les modalités.",
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.step} delay={index * 0.1}>
                  <article className="card-dark card-hover card-shine flex h-full flex-col p-8">
                    <div className="flex items-start justify-between">
                      <span className="grid h-14 w-14 place-items-center rounded-[1.4rem] border border-gold/25 bg-gold/10 text-gold">
                        <Icon size={24} />
                      </span>
                      <span className="big-number text-5xl">{item.step}</span>
                    </div>
                    <h3 className="font-display mt-7 text-2xl font-semibold text-cream">{item.title}</h3>
                    <p className="mt-4 flex-1 text-sm leading-7 text-cream/65">{item.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.12}>
            <div className="glass mt-8 flex flex-col gap-6 rounded-[1.75rem] border border-gold/20 p-7 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
                <span className="inline-flex items-center gap-2.5 text-sm text-cream/85">
                  <CreditCard size={20} className="text-gold" /> Carte bancaire · Fedapay
                </span>
                <span className="inline-flex items-center gap-2.5 text-sm text-cream/85">
                  <Smartphone size={20} className="text-gold" /> MTN Moov · Celtiis
                </span>
                <span className="inline-flex items-center gap-2.5 text-sm text-cream/85">
                  <MessageCircle size={20} className="text-gold" /> Confirmation WhatsApp
                </span>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/panier" className="btn btn-gold inline-flex items-center gap-2">
                  Voir mon panier <ArrowRight size={17} />
                </Link>
                <WhatsAppLink message={buildGeneralMessage("une commande directe")} label="Écrire sur WhatsApp" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════ PRESTATIONS ═══════════ */}
      <section className="relative overflow-hidden border-y border-cream/10 bg-night/60">
        <div className="pattern-diamonds pointer-events-none absolute inset-0 opacity-30" />
        <div className="shell relative py-24 lg:py-28">
          <SectionHeading
            eyebrow="Au-delà de la dégustation"
            title={<>Des prestations qui <span className="gold-text display-italic">rassemblent</span></>}
            description="Buffets traditionnels, boissons et accessoires pour vos anniversaires, baptêmes et cérémonies à Cotonou."
            align="center"
          />
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              {
                icon: CalendarDays,
                title: "Prestations événementielles",
                text: "Un accompagnement adapté à la nature de votre manifestation et au nombre de convives.",
                href: "/prestations",
                label: "Voir les prestations",
              },
              {
                icon: PackageOpen,
                title: "Location d’accessoires",
                text: "Calebasses, verres en terre cuite et éléments de présentation pour un service mémorable.",
                href: "/location",
                label: "Demander une location",
              },
              {
                icon: MapPin,
                title: "Livraison & retrait",
                text: "Recevez vos boissons et coffrets à Cotonou ou récupérez votre commande sur rendez-vous.",
                href: "/commande",
                label: "Composer ma commande",
              },
            ].map((service, index) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.title} delay={index * 0.08} className="h-full">
                  <article className="card-dark card-hover card-shine flex h-full flex-col p-8">
                    <span className="grid h-14 w-14 place-items-center rounded-[1.5rem] border border-gold/25 bg-gold/10 text-gold">
                      <Icon size={24} />
                    </span>
                    <h3 className="font-display mt-7 text-2xl font-semibold text-cream">{service.title}</h3>
                    <p className="mt-4 flex-1 text-sm leading-7 text-cream/65">{service.text}</p>
                    <Link href={service.href} className="link-line mt-7">
                      {service.label} <ArrowRight size={15} />
                    </Link>
                  </article>
                </Reveal>
              );
            })}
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
