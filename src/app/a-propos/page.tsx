import type { Metadata } from "next";
import {
  ArrowRight,
  Cake,
  CalendarDays,
  CheckCircle2,
  Church,
  Clock3,
  Gift,
  GlassWater,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
  Truck,
  Users,
  BookOpen,
} from "lucide-react";
import Link from "next/link";
import { BrandIcon, WhatsAppIcon } from "@/components/brand-icon";
import { ContactForm } from "@/components/contact-form";
import { MarqueeBand } from "@/components/marquee-band";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { VideoPlayer } from "@/components/video-player";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { brand, services, socialLinks } from "@/data/catalog";
import { videoSources } from "@/data/gallery";
import { buildGeneralMessage } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "À propos & contact",
  description:
    "Découvrez l’histoire, la mission et les prestations de WA FÀ-KÒ à Cotonou. Contactez la marque par téléphone, e-mail, WhatsApp ou via le formulaire de contact.",
  alternates: { canonical: "/a-propos" },
  openGraph: {
    title: "À propos & contact | WA FÀ-KÒ",
    description: "La référence en boissons traditionnelles à Cotonou : notre histoire, nos prestations et nos coordonnées.",
    url: "/a-propos",
    images: ["/images/Hero/hero-image.jpg"],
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

export default function AProposPage() {
  return (
    <>
      <PageHero
        eyebrow="Notre histoire"
        title={
          <>
            La tradition dans <span className="gold-text display-italic">chaque dégustation</span>
          </>
        }
        description="WEFA porte une vision : celle de traditions vivantes, qui continuent de nous rassembler et de nous ressembler."
        image="/images/Hero/hero-image.jpg"
        imageAlt="Univers traditionnel et chaleureux des boissons WA FÀ-KÒ"
        breadcrumbs={[{ label: "Accueil", href: "/" }, { label: "À propos & contact" }]}
        stats={[
          { value: "03", label: "Boissons" },
          { value: "Cotonou", label: "Bénin" },
          { value: "WhatsApp", label: "Contact direct" },
        ]}
        actions={
          <>
            <a href="#contact" className="btn btn-gold">Nous contacter <ArrowRight size={16} /></a>
            <a href="#prestations" className="btn btn-outline">Nos prestations</a>
          </>
        }
      />
      <MarqueeBand items={["Notre histoire", "Notre mission", "Nos prestations", "Contact direct", "Cotonou · Bénin"]} />

      <section className="section-light relative overflow-hidden">
        <div className="pattern-diamonds-dark pattern-fade absolute inset-0 opacity-50" />
        <div className="shell grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-start relative">
          <Reveal>
            <span className="eyebrow eyebrow-dark">À propos</span>
            <h2 className="display-title mt-6 text-[clamp(2.6rem,5.5vw,4.6rem)] text-heading text-balance leading-[1.05]">
              Une marque née du goût de <span className="text-amber">transmettre</span>
            </h2>
            <div className="lede-dark mt-8 max-w-xl space-y-6">
              <p>
                WEFA est une invitation à redécouvrir la beauté de nos traditions et le plaisir de les faire vivre au quotidien.
              </p>
              <p>
                Nos boissons, nos coffrets et nos prestations sont pensés pour les moments que l’on partage.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="grid gap-5 sm:grid-cols-2">
            {[
              {
                icon: BookOpen,
                title: "Notre mission",
                text: "Elle fait dialoguer authenticité et modernité dans un univers où chaque détail a son importance.",
              },
              {
                icon: Users,
                title: "Notre vision",
                text: "WEFA porte une vision : celle de traditions vivantes, qui continuent de nous rassembler et de nous ressembler.",
              },
              {
                icon: HeartHandshake,
                title: "Notre engagement",
                text: "Une autre façon de célébrer ce qui fait notre richesse.",
              },
              {
                icon: MapPin,
                title: "Notre ancrage",
                text: "Cotonou, au Bénin, avec des livraisons et des prestations organisées selon les besoins.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card-light card-light-hover p-7">
                  <Icon size={24} className="text-amber mb-3" />
                  <h3 className="font-display mt-1 text-xl font-semibold text-heading">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-cocoa/70">{item.text}</p>
                </div>
              );
            })}
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="mt-8 grid gap-4 border-t border-cocoa/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Boissons traditionnelles",
              "Coffrets composés",
              "Prestations événementielles",
              "Location d’accessoires",
            ].map((activity) => (
              <div key={activity} className="flex items-center gap-3 rounded-[2rem] border border-cocoa/10 bg-white p-4">
                <CheckCircle2 size={19} className="shrink-0 text-amber" />
                <span className="text-sm font-bold text-cocoa/80">{activity}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="relative overflow-hidden border-y border-cream/10 bg-night/70">
        <div className="shell relative z-10 py-20 lg:py-24">
          <SectionHeading
            eyebrow="Présentation"
            title={<>WA FÀ-KÒ en <span className="gold-text display-italic">images</span></>}
            description="Découvrez notre maison, nos boissons et l’art du partage à Cotonou."
            align="center"
          />
          <Reveal delay={0.1}>
            <div className="hero-frame relative mx-auto mt-10 max-w-4xl overflow-hidden rounded-[2rem] border border-gold/25 shadow-[0_35px_90px_rgba(0,0,0,0.55)]">
              <VideoPlayer
                sources={videoSources}
                overlayClassName="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent"
                muted={false}
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="prestations" className="section-light scroll-mt-24 border-y border-cocoa/10 pb-28">
        <div className="pattern-diamonds-dark pattern-fade absolute inset-0 opacity-50" />
        <div className="shell relative">
          <SectionHeading
            eyebrow="Nos prestations"
            title={<>Vos événements, <span className="text-amber">notre savoir-faire</span></>}
            description="Anniversaires, baptêmes, cérémonies : nos buffets et nos boissons accompagnent vos réceptions à Cotonou."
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

      <section id="contact" className="section-space scroll-mt-24">
        <div className="shell">
          <SectionHeading
            eyebrow="Contact"
            title={<>Parlons de <span className="text-gold">votre projet</span></>}
            description="Un coffret, une commande, une prestation ou une location : choisissez le canal qui vous convient."
          />

          <div className="mt-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <Reveal className="space-y-6">
              <div className="panel p-7 lg:p-9">
                <span className="eyebrow">Coordonnées</span>
                <div className="mt-6 space-y-6">
                  <a href={brand.phoneHref} className="flex items-start gap-3 text-sm text-cream/75 transition-colors hover:text-gold">
                    <Phone size={19} className="mt-0.5 shrink-0 text-gold" />
                    <span>
                      <strong className="block text-cream">Téléphone</strong>{brand.phoneDisplay}
                    </span>
                  </a>
                  <a href={brand.emailHref} className="flex items-start gap-3 text-sm text-cream/75 transition-colors hover:text-gold">
                    <Mail size={19} className="mt-0.5 shrink-0 text-gold" />
                    <span>
                      <strong className="block text-cream">E-mail</strong>{brand.email}
                    </span>
                  </a>
                  <div className="flex items-start gap-3 text-sm text-cream/75">
                    <MapPin size={19} className="mt-0.5 shrink-0 text-gold" />
                    <span>
                      <strong className="block text-cream">Localisation</strong>{brand.address}
                    </span>
                  </div>
                  <div className="flex items-start gap-3 text-sm text-cream/75">
                    <Clock3 size={19} className="mt-0.5 shrink-0 text-gold" />
                    <span>
                      <strong className="block text-cream">Disponibilités</strong>Contactez l’équipe pour convenir d’un rendez-vous.
                    </span>
                  </div>
                </div>
                <div className="mt-8">
                  <WhatsAppLink message={buildGeneralMessage("vos services")} label="Écrire sur WhatsApp" className="btn btn-gold w-full" />
                </div>
                <div className="mt-7 flex items-center gap-2.5 flex-wrap">
                  {socialLinks.map((link) => {
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${link.label} — profil officiel WA FÀ-KÒ`}
                        className="social-link"
                      >
                        <BrandIcon name={link.icon} size={18} />
                      </a>
                    );
                  })}
                </div>
                <p className="mt-4 text-xs leading-5 text-cream/45">Liens vers les profils officiels WA FÀ-KÒ.</p>
                <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-gold/20">
                  <iframe
                    title="Localisation WA FÀ-KÒ sur Google Maps"
                    src="https://www.google.com/maps?q=WA+FÀ-KÒ+Cotonou+Bénin&output=embed"
                    width="100%"
                    height="220"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="block w-full border-0"
                  />
                </div>
                <a
                  href={brand.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line mt-4 inline-flex"
                >
                  Ouvrir dans Google Maps <ArrowRight size={14} />
                </a>
              </div>

              <div className="panel relative overflow-hidden p-7 lg:p-9">
                <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-gold/12 blur-2xl" />
                <Truck size={25} className="text-gold" />
                <h3 className="font-display mt-6 text-2xl font-semibold text-cream">Livraison & retrait</h3>
                <p className="mt-4 text-sm leading-7 text-cream/65">
                  {brand.deliveryArea} Les frais de livraison sont communiqués selon le quartier ; le retrait se fait
                  sur rendez-vous à Cotonou.
                </p>
                <Link href="/xwe-fa" className="link-line mt-6 block">
                  <Gift size={15} /> Composer ma commande
                </Link>
              </div>

              <div className="flex items-start gap-3 rounded-[2rem] border border-gold/20 bg-gold/6 p-6 text-sm leading-6 text-cream/70">
                <WhatsAppIcon size={19} className="mt-0.5 shrink-0 text-gold" />
                <span>Pour une réponse rapide, WhatsApp reste le canal le plus direct pour les commandes et disponibilités.</span>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
