import type { Metadata } from "next";
import {
  ArrowRight,
  Cake,
  CalendarDays,
  Gift,
  GlassWater,
  HeartHandshake,
  MessageCircle,
  Phone,
  Sparkles,
  Truck,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { MarqueeBand } from "@/components/marquee-band";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { brand, services } from "@/data/catalog";
import { buildGeneralMessage } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Prestations événementielles — WA FÀ-KÒ",
  description:
    "WA FÀ-KÒ accompagne vos événements à Cotonou : baptêmes, communions, anniversaires, buffets et cérémonies. Boissons traditionnelles, coffrets et location d’accessoires. Devis sur mesure.",
  alternates: { canonical: "/prestations" },
  openGraph: {
    title: "Prestations événementielles | WA FÀ-KÒ",
    description:
      "Anniversaires, baptêmes, communions, buffets et cérémonies : confiez votre événement à WA FÀ-KÒ à Cotonou, Bénin.",
    url: "/prestations",
    images: ["/images/coffret-celebration.jpg"],
  },
};

const serviceIcons = {
  cake: Cake,
  heart: HeartHandshake,
  sparkles: Sparkles,
  glass: GlassWater,
  users: Users,
  calendar: CalendarDays,
};

const univers = [
  {
    title: "Baptêmes & communions",
    image: "/images/gallery-evenement-1.jpg",
    imageAlt: "Cérémonie traditionnelle WA FÀ-KÒ",
    description:
      "Un service respectueux des traditions, adapté à l’accueil de la famille et des invités, avec boissons et accessoires en terre cuite.",
    icon: HeartHandshake,
  },
  {
    title: "Anniversaires",
    image: "/images/gallery-evenement-2.jpg",
    imageAlt: "Fête d’anniversaire avec calebasses",
    description:
      "Un coin dégustation qui donne à la fête une signature chaleureuse et mémorable, pour petits et grands.",
    icon: Cake,
  },
  {
    title: "Buffets & réceptions",
    image: "/images/gallery-detail-1.jpg",
    imageAlt: "Buffet traditionnel avec boissons",
    description:
      "Une sélection de boissons traditionnelles intégrée harmonieusement à votre buffet, avec présentation soignée.",
    icon: UtensilsCrossed,
  },
  {
    title: "Cérémonies & événements pro",
    image: "/images/gallery-detail-2.jpg",
    imageAlt: "Cérémonie culturelle avec boissons traditionnelles",
    description:
      "Un accompagnement sur mesure pour les moments qui portent une valeur culturelle forte.",
    icon: CalendarDays,
  },
];

const processSteps = [
  {
    number: "01",
    title: "Décrivez votre événement",
    text: "Date, lieu, type de manifestation, nombre de convives et précisions utiles.",
  },
  {
    number: "02",
    title: "Choisissez votre formule",
    text: "Boissons seules, coffrets, location d’accessoires ou prestation complète : nous composons avec vous.",
  },
  {
    number: "03",
    title: "Recevez votre devis",
    text: "WA FÀ-KÒ confirme disponibilités, tarifs et modalités, puis vous envoie un devis personnalisé.",
  },
  {
    number: "04",
    title: "Livraison & installation",
    text: "Livraison à Cotonou, mise en place des accessoires et service le jour J, confirmé sur WhatsApp.",
  },
];

export default function PrestationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Prestations · Cotonou"
        title={
          <>
            Vos événements, <span className="gold-text display-italic">notre savoir-faire</span>
          </>
        }
        description="WA FÀ-KÒ accompagne les moments de vie avec des boissons traditionnelles, des coffrets composés et des accessoires en location. Un devis sur mesure pour chaque manifestation."
        image="/images/coffret-celebration.jpg"
        imageAlt="Prestation événementielle WA FÀ-KÒ avec boissons et calebasses"
        breadcrumbs={[{ label: "Accueil", href: "/" }, { label: "Prestations" }]}
        stats={[
          { value: "06", label: "Univers d’événements" },
          { value: "Sur devis", label: "Tarifs" },
          { value: "BJ", label: "Cotonou" },
        ]}
        actions={
          <>
            <WhatsAppLink message={buildGeneralMessage("une prestation événementielle")} label="Demander un devis" />
            <Link href="/coffrets" className="btn btn-outline">
              <Gift size={16} /> Voir les coffrets
            </Link>
          </>
        }
      />
      <MarqueeBand items={["Baptêmes", "Communions", "Anniversaires", "Buffets", "Cérémonies", "Événements professionnels"]} />

      <section className="section-space relative overflow-hidden">
        <div className="pattern-diamonds pattern-fade absolute inset-0 opacity-35" />
        <div className="shell">
          <SectionHeading
            eyebrow="Nos univers"
            title={<>Chaque moment a <span className="text-gold">son univers</span></>}
            description="Baptêmes, communions, anniversaires, buffets et cérémonies : nous adaptons boissons, coffrets et accessoires à chaque type de célébration."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {univers.map((u, index) => {
              const Icon = u.icon;
              return (
                <Reveal key={u.title} delay={index * 0.07} className="h-full">
                  <figure className="image-frame image-shade card-hover group relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-cream/10">
                    <Image
                      src={u.image}
                      alt={u.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover object-center"
                    />
                    <figcaption className="absolute inset-0 z-20 flex flex-col justify-end p-6 bg-gradient-to-t from-night/90 via-night/40 to-transparent">
                      <span className="mb-3 grid h-10 w-10 place-items-center rounded-2xl border border-gold/30 bg-ink/75 text-gold">
                        <Icon size={20} />
                      </span>
                      <h3 className="font-display text-xl font-semibold text-cream">{u.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-cream/70">{u.description}</p>
                    </figcaption>
                  </figure>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-light relative overflow-hidden border-t border-[#3a2416]/10 pb-28">
        <div className="pattern-diamonds-dark pattern-fade absolute inset-0 opacity-50" />
        <div className="shell relative">
          <SectionHeading
            eyebrow="Nos services"
            title={<>Tout ce qu’il faut pour <span className="text-[#a3611f]">réussir votre événement</span></>}
            description="Boissons traditionnelles, coffrets signatures, location d’accessoires et accompagnement sur mesure."
          />
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = serviceIcons[service.icon];
              return (
                <Reveal key={service.title} delay={index * 0.06} className="h-full">
                  <div className="card-light card-light-hover flex h-full gap-5 p-7">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[2rem] border border-[#a3611f]/25 bg-[#a3611f]/8 text-[#a3611f]">
                      <Icon size={22} />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#26160c]">{service.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-[#3a2416]/70">{service.description}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-space relative overflow-hidden border-y border-cream/10 bg-night/60">
        <div className="pattern-diamonds absolute inset-0 opacity-45" />
        <div className="shell relative">
          <SectionHeading
            eyebrow="Comment ça marche"
            title={<>Votre événement <span className="text-gold">en quatre étapes</span></>}
            align="center"
          />
          <div className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-8">
            {processSteps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.08} className="relative text-center">
                <div className="relative z-10 mx-auto grid h-16 w-16 place-items-center rounded-full border border-gold/35 bg-ink shadow-[0_0_50px_rgba(199,123,39,0.3)]">
                  <span className="font-display text-gold text-lg font-bold">{step.number}</span>
                </div>
                <h3 className="font-display mt-6 text-xl font-semibold text-cream">{step.title}</h3>
                <p className="mx-auto mt-4 max-w-xs text-sm leading-7 text-cream/65">{step.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space-sm relative overflow-hidden">
        <div className="shell">
          <Reveal>
            <div className="hero-frame relative overflow-hidden rounded-[2.25rem] border border-gold/30 shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
              <Image
                src="/images/hero-image.jpg"
                alt="Univers WA FÀ-KÒ pour vos événements"
                fill
                sizes="100vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a0705]/98 via-[#0a0705]/80 to-[#0a0705]/55" />
              <div className="grain absolute inset-0" />
              <div className="relative grid gap-10 p-10 md:p-16 lg:grid-cols-[1.15fr_0.9fr] lg:items-center">
                <div>
                  <span className="eyebrow">Parlons de votre événement</span>
                  <h2 className="display-title mt-6 text-[clamp(2.4rem,5.5vw,4.4rem)] text-cream text-balance leading-[1.05]">
                    Un devis sur <span className="gold-text display-italic">mesure pour vous</span>
                  </h2>
                  <p className="lede mt-7 max-w-xl leading-relaxed">
                    Baptême, communion, anniversaire, buffet ou cérémonie : décrivez-nous votre projet et nous
                    vous proposons une formule adaptée, boissons et accessoires inclus.
                  </p>
                  <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                    <WhatsAppLink
                      message={buildGeneralMessage("une prestation événementielle sur mesure")}
                      label="Demander un devis sur WhatsApp"
                    />
                    <Link href="/a-propos#contact" className="btn btn-outline">
                      <Phone size={18} /> Nous appeler
                    </Link>
                  </div>
                </div>
                <div className="glass rounded-[2rem] p-7 backdrop-blur-lg border border-cream/15">
                  <p className="field-label mb-3">Ce que nous confirmons avec vous</p>
                  <ul className="space-y-4 text-sm leading-7 text-cream/75">
                    <li className="flex items-start gap-3">
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-gold" />
                      Disponibilités et date de l’événement
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-gold" />
                      Quantités de boissons et d’accessoires
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-gold" />
                      Frais de livraison à Cotonou
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-gold" />
                      Modalités de retrait et d’installation
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
