import type { Metadata } from "next";
import {
  ArrowRight,
  Cake,
  CalendarDays,
  Check,
  Church,
  Gift,
  GlassWater,
  HeartHandshake,
  Phone,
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
import { services, buffetFormulas, buffetNotes } from "@/data/catalog";
import { buildGeneralMessage } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Prestations événementielles — WA FÀ-KÒ",
  description:
    "WA FÀ-KÒ accompagne vos événements à Cotonou : buffets traditionnels dès 3 000 FCFA/personne (À la Case, Au Cœur de la Case, À la Table des Anciens), baptêmes, communions, anniversaires et cérémonies. Devis sur mesure.",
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
  church: Church,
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
    text: "À la Case, Au Cœur de la Case ou À la Table des Anciens : trois formules buffet, entièrement ajustables selon votre événement.",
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
        description="Nous donnons vie à vos événements à travers des prestations de buffets traditionnels, des boissons authentiques et des assortiments d'amuse-bouches. Nous mettons notre savoir-faire au service de vos réceptions pour faire de chaque rencontre un véritable moment de plaisir et de partage."
        image="/images/coffret-celebration.jpg"
        imageAlt="Prestation événementielle WA FÀ-KÒ avec boissons et calebasses"
        breadcrumbs={[{ label: "Accueil", href: "/" }, { label: "Prestations" }]}
        stats={[
          { value: "03", label: "Formules buffet" },
          { value: "Dès 3 000 F", label: "Par personne" },
          { value: "Cotonou", label: "Bénin" },
        ]}
        actions={
          <>
            <WhatsAppLink message={buildGeneralMessage("une prestation événementielle")} label="Demander un devis" />
            <Link href="/xwe-fa" className="btn btn-outline">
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

      <section className="section-light relative overflow-hidden border-t border-cocoa/10 pb-28">
        <div className="pattern-diamonds-dark pattern-fade absolute inset-0 opacity-50" />
        <div className="shell relative">
          <SectionHeading
            eyebrow="Nos services"
            title={<>Tout ce qu’il faut pour <span className="text-amber">réussir votre événement</span></>}
            description="Boissons traditionnelles, coffrets signatures, location d’accessoires et accompagnement sur mesure."
          />
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = serviceIcons[service.icon];
              return (
                <Reveal key={service.title} delay={index * 0.06} className="h-full">
                  <div className="card-light card-light-hover flex h-full gap-5 p-7">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[2rem] border border-amber/25 bg-amber/8 text-amber">
                      <Icon size={22} />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-heading">{service.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-cocoa/70">{service.description}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ FORMULES BUFFET — LE DOSSIER ═══════════ */}
      <section id="formules" className="dossier relative overflow-hidden py-20 lg:py-28">
        <div className="big-number-architecture big-number-architecture-dark pointer-events-none absolute right-[6%] top-6 hidden lg:block" aria-hidden="true">03</div>
        <div className="shell relative">
          <div className="grid gap-10 lg:grid-cols-[1fr_20rem] lg:items-end">
            <Reveal>
              <div className="flex items-end gap-6">
                <div>
                  <span className="eyebrow eyebrow-indigo">Buffets traditionnels</span>
                  <h2 className="display-title mt-4 text-[clamp(2.4rem,5.5vw,4.2rem)] text-ink-soft text-balance">
                    Trois formules, <span className="display-italic text-vodun">trois voyages</span>
                  </h2>
                </div>
              </div>
              <p className="lede-dark mt-6 max-w-2xl leading-[1.9]">
                Nous donnons vie à vos événements à travers des prestations de buffets traditionnels, des boissons authentiques et des assortiments d&apos;amuse-bouches. Nous mettons notre savoir-faire au service de vos réceptions pour faire de chaque rencontre un véritable moment de plaisir et de partage.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="margin-note">
                Notes de la maison — chaque buffet est entièrement ajustable selon vos envies, le nombre
                d’invités et le type d’événement.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 space-y-10">
            {buffetFormulas.map((formula, index) => (
              <Reveal key={formula.slug} delay={index * 0.06}>
                <article className="archive-card p-8 lg:p-12">
                  <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
                    {/* Identité & tarif */}
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="tag">Formule 0{index + 1}</span>
                        {formula.featured && <span className="stamp stamp-solid">Signature</span>}
                        <span className="stamp">{formula.pricePerPerson} / personne</span>
                      </div>
                      <h3 className="font-display mt-6 text-[clamp(1.9rem,3.5vw,2.6rem)] font-semibold leading-tight text-ink-soft">
                        {formula.name}
                      </h3>
                      <p className="mono mt-3 text-[0.68rem] uppercase tracking-[0.16em] text-kumasi">
                        {formula.tagline}
                      </p>
                      <p className="mt-5 text-sm leading-7 text-ink-soft/70">{formula.intro}</p>

                      <div className="dossier-rule mt-7" />
                      <div className="mt-6 flex items-baseline gap-3">
                        <span className="font-display text-[2.6rem] font-bold leading-none text-vodun">
                          {formula.pricePerPerson}
                        </span>
                        <span className="mono text-[0.66rem] uppercase tracking-[0.14em] text-ink-soft/55">
                          par personne
                        </span>
                      </div>
                      <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-ink-soft/75">
                        <Users size={15} className="text-kumasi" />
                        À partir de {formula.minGuests} personnes
                      </p>
                      <ul className="mt-4 space-y-1.5">
                        {formula.examples.map((example) => (
                          <li key={example} className="mono text-[0.68rem] tracking-[0.04em] text-ink-soft/60">
                            {example}
                          </li>
                        ))}
                      </ul>

                      <p className="margin-note mt-7">{formula.closing}</p>

                      <WhatsAppLink
                        message={buildGeneralMessage(`la formule buffet « ${formula.name} » (${formula.pricePerPerson}/personne)`)}
                        label="Réserver cette formule"
                        className="btn btn-indigo mt-8"
                      />
                    </div>

                    {/* Contenu de la formule */}
                    <div className="grid gap-8 sm:grid-cols-2">
                      <div>
                        <p className="field-label mb-4 flex items-center gap-2 text-vodun">
                          <UtensilsCrossed size={14} /> Votre buffet
                        </p>
                        <p className="mono text-[0.64rem] uppercase tracking-[0.12em] text-kumasi">
                          {formula.amuseBouches.count}
                          {formula.amuseBouches.choiceNote ? ` ${formula.amuseBouches.choiceNote}` : ""}
                        </p>
                        <ul className="mt-3 space-y-2">
                          {formula.amuseBouches.items.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-sm leading-6 text-ink-soft/75">
                              <Check size={13} className="mt-1 shrink-0 text-vodun" />
                              {item}
                            </li>
                          ))}
                        </ul>

                        <p className="field-label mb-3 mt-8 flex items-center gap-2 text-vodun">
                          <GlassWater size={14} /> Boissons incluses
                        </p>
                        <ul className="space-y-2">
                          {formula.drinks.map((drink) => (
                            <li key={drink} className="flex items-start gap-2 text-sm leading-6 text-ink-soft/75">
                              <Check size={13} className="mt-1 shrink-0 text-vodun" />
                              {drink}
                            </li>
                          ))}
                        </ul>
                        {formula.aperitif && (
                          <p className="margin-note mt-4">
                            <strong className="text-ink-soft">L’apéritif.</strong> {formula.aperitif}
                          </p>
                        )}
                      </div>

                      <div>
                        <p className="field-label mb-4 flex items-center gap-2 text-vodun">
                          <HeartHandshake size={14} /> L’expérience comprend
                        </p>
                        <ul className="space-y-2">
                          {formula.experience.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-sm leading-6 text-ink-soft/75">
                              <Check size={13} className="mt-1 shrink-0 text-kumasi" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* NB — À savoir */}
          <Reveal delay={0.1}>
            <div className="archive-card mt-12 p-8 lg:p-10">
              <div className="flex items-center gap-3">
                <span className="stamp">NB — À savoir</span>
                <span className="mono text-[0.62rem] uppercase tracking-[0.16em] text-ink-soft/45">
                  Conditions des formules
                </span>
              </div>
              <ul className="mt-6 grid gap-4 md:grid-cols-2">
                {buffetNotes.map((note) => (
                  <li key={note} className="margin-note">{note}</li>
                ))}
              </ul>
            </div>
          </Reveal>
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
              <div className="absolute inset-0 bg-gradient-to-r from-ink/98 via-ink/80 to-ink/55" />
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
