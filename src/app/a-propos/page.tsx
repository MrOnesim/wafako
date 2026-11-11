import type { Metadata } from "next";
import {
  ArrowRight,
  Cake,
  CalendarDays,
  Camera,
  CheckCircle2,
  Clock3,
  Gift,
  GlassWater,
  HeartHandshake,
  Mail,
  MapPin,
  MessageCircle,
  Music2,
  Phone,
  Sparkles,
  ThumbsUp,
  Truck,
  Users,
} from "lucide-react";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { MarqueeBand } from "@/components/marquee-band";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { brand, services, socialLinks } from "@/data/catalog";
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
    images: ["/images/hero-image.jpg"],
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

const socialIcons = {
  instagram: Camera,
  facebook: ThumbsUp,
  tiktok: Music2,
};

export default function AProposPage() {
  return (
    <>
      <PageHero
        eyebrow="Notre histoire · Cotonou"
        title={
          <>
            La tradition dans <span className="gold-text display-italic">chaque dégustation</span>
          </>
        }
        description="WA FÀ-KÒ valorise le patrimoine culturel béninois à travers les boissons traditionnelles, les coffrets, les prestations et la location d’accessoires. Découvrez notre histoire et contactez-nous."
        image="/images/hero-image.jpg"
        imageAlt="Univers traditionnel et chaleureux des boissons WA FÀ-KÒ"
        breadcrumbs={[{ label: "Accueil", href: "/" }, { label: "À propos & contact" }]}
        stats={[
          { value: "06", label: "Prestations" },
          { value: "BJ", label: "Cotonou" },
          { value: "7j/7", label: "WhatsApp" },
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
            <h2 className="display-title mt-6 text-[clamp(2.6rem,5.5vw,4.6rem)] text-[#26160c] text-balance leading-[1.05]">
              Une marque née du goût de <span className="text-[#a3611f]">transmettre</span>
            </h2>
            <div className="lede-dark mt-8 max-w-xl space-y-6">
              <p>
                WA FÀ-KÒ est une marque installée à Cotonou qui place les boissons traditionnelles béninoises au cœur
                de son projet. Elle les présente comme un patrimoine vivant : des recettes, des gestes de service et
                des moments de convivialité à faire découvrir.
              </p>
              <p>
                Autour d’Atan tchéké, de Tchakpalo vivi et de Tchoukoutou boss, la maison développe une offre
                complète : commercialisation de boissons, coffrets composés, livraison, prestations événementielles
                et location d’accessoires traditionnels.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="grid gap-5 sm:grid-cols-2">
            {[
              {
                icon: Sparkles,
                title: "Notre mission",
                text: "Valoriser les boissons traditionnelles béninoises et les rendre accessibles dans une expérience contemporaine.",
              },
              {
                icon: Users,
                title: "Notre vision",
                text: "Faire de WA FÀ-KÒ une référence durable du patrimoine gustatif et de la convivialité au Bénin.",
              },
              {
                icon: HeartHandshake,
                title: "Notre engagement",
                text: "Respecter les traditions, privilégier le partage et confirmer au client des informations fiables.",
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
                  <Icon size={24} className="text-[#a3611f] mb-3" />
                  <h3 className="font-display mt-1 text-xl font-semibold text-[#26160c]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#3a2416]/70">{item.text}</p>
                </div>
              );
            })}
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="mt-8 grid gap-4 border-t border-[#3a2416]/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Boissons traditionnelles",
              "Coffrets composés",
              "Prestations événementielles",
              "Location d’accessoires",
            ].map((activity) => (
              <div key={activity} className="flex items-center gap-3 rounded-[2rem] border border-[#3a2416]/10 bg-white p-4">
                <CheckCircle2 size={19} className="shrink-0 text-[#a3611f]" />
                <span className="text-sm font-bold text-[#3a2416]/80">{activity}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="prestations" className="section-light scroll-mt-24 border-y border-[#3a2416]/10 pb-28">
        <div className="pattern-diamonds-dark pattern-fade absolute inset-0 opacity-50" />
        <div className="shell relative">
          <SectionHeading
            eyebrow="Nos prestations"
            title={<>Vos événements, <span className="text-[#a3611f]">notre savoir-faire</span></>}
            description="WA FÀ-KÒ accompagne les moments de vie avec des boissons, des accessoires et une présentation adaptée à chaque manifestation."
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
                      <strong className="block text-cream">Disponibilités</strong>Horaires et rendez-vous à confirmer avec l’équipe.
                    </span>
                  </div>
                </div>
                <div className="mt-8">
                  <WhatsAppLink message={buildGeneralMessage("vos services")} label="Écrire sur WhatsApp" className="btn btn-gold w-full" />
                </div>
                <div className="mt-7 flex items-center gap-2.5 flex-wrap">
                  {socialLinks.map((link) => {
                    const Icon = socialIcons[link.icon as keyof typeof socialIcons];
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${link.label} — profil officiel WA FÀ-KÒ`}
                        className="social-link"
                      >
                        <Icon size={18} />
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
                <Link href="/coffrets" className="link-line mt-6 block">
                  <Gift size={15} /> Composer ma commande
                </Link>
              </div>

              <div className="flex items-start gap-3 rounded-[2rem] border border-gold/20 bg-gold/6 p-6 text-sm leading-6 text-cream/70">
                <MessageCircle size={19} className="mt-0.5 shrink-0 text-gold" />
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
