import type { Metadata } from "next";
import { ArrowRight, CalendarDays, CheckCircle2, MessageCircle, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { MarqueeBand } from "@/components/marquee-band";
import { PageHero } from "@/components/page-hero";
import { RentalCatalog } from "@/components/rental-catalog";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { VideoPlayer } from "@/components/video-player";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { accessories } from "@/data/catalog";
import { buildGeneralMessage } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Location d’accessoires traditionnels",
  description:
    "Louez des calebasses, verres en terre cuite et ensembles de présentation WA FÀ-KÒ pour vos événements à Cotonou. Demande de location par WhatsApp, tarifs et disponibilités sur confirmation.",
  alternates: { canonical: "/location" },
  openGraph: {
    title: "Location d’accessoires | WA FÀ-KÒ",
    description: "Calebasses, terre cuite et éléments de présentation pour vos buffets et cérémonies.",
    url: "/location",
    images: ["/images/accessoires-calebasses.jpg"],
  },
};

export default function LocationPage() {
  return (
    <>
      <PageHero
        eyebrow="Location · Événements"
        title={
          <>
            Les accessoires qui donnent <span className="gold-text display-italic">l’âme de la fête</span>
          </>
        }
        description="Calebasses, verres en terre cuite, plateaux et éléments de présentation : composez un service traditionnel et élégant pour votre événement à Cotonou."
        image="/images/accessoires-calebasses.jpg"
        imageAlt="Calebasses traditionnelles proposées à la location par WA FÀ-KÒ"
        breadcrumbs={[{ label: "Accueil", href: "/" }, { label: "Location" }]}
        stats={[
          { value: "03", label: "Univers" },
          { value: "Sur devis", label: "Tarifs" },
          { value: "BJ", label: "Cotonou" },
        ]}
        actions={
          <>
            <a href="#catalogue-location" className="btn btn-gold">Voir les accessoires <ArrowRight size={16} /></a>
            <WhatsAppLink message={buildGeneralMessage("la location d’accessoires")} label="Poser une question" className="btn btn-outline" />
          </>
        }
      />
      <MarqueeBand items={["Calebasses", "Terre cuite", "Présentation", "Devis sur mesure", "Confirmation WhatsApp"]} />

      {/* ═══════════ VIDÉO DE PRÉSENTATION LOCATION ═══════════ */}
      <section className="relative overflow-hidden border-t border-cream/10 bg-night/60">
        <div className="pattern-diamonds pattern-fade absolute inset-0 opacity-30" />
        <div className="shell relative z-10 py-24 lg:py-28">
          <Reveal>
            <div className="mx-auto max-w-4xl text-center">
              <span className="eyebrow eyebrow-center">Présentation WA FÀ-KÒ</span>
              <h2 className="display-title mt-6 text-[clamp(2.4rem,5vw,4rem)] text-cream text-balance">
                Découvrez <span className="gold-text display-italic">nos accessoires en mouvement</span>
              </h2>
              <p className="lede mx-auto mt-6 max-w-xl">
                Calebasses, verres en terre cuite et ensembles de présentation pour vos événements à Cotonou.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="hero-frame relative mx-auto mt-14 max-w-4xl overflow-hidden rounded-[2rem] border border-gold/25 shadow-[0_35px_90px_rgba(0,0,0,0.55)]">
              <VideoPlayer
                sources={[{ src: "/Vidéo-de-présentation-des-location.mp4", type: "video/mp4" }]}
                overlayClassName="absolute inset-0 bg-gradient-to-t from-[#0e0a07]/70 via-transparent to-transparent"
                muted={false}
              />
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <WhatsAppLink
                message={buildGeneralMessage("la location d’accessoires")}
                label="Demander une location"
              />
              <Link href="#catalogue-location" className="btn btn-outline">
                Voir les accessoires <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-light relative overflow-hidden border-t border-[#3a2416]/10 pb-28">
        <div className="pattern-diamonds-dark pattern-fade absolute inset-0 opacity-50" />
        <div className="shell">
          <Reveal className="panel-light flex flex-col items-start gap-6 p-8 lg:p-12 md:flex-row md:items-center md:justify-between relative overflow-hidden">
            <div className="max-w-3xl relative z-10">
              <span className="eyebrow eyebrow-dark">Une offre sur mesure</span>
              <h2 className="font-display mt-5 text-[clamp(2rem,4vw,3rem)] leading-tight text-[#26160c]">
                Les tarifs et les disponibilités sont confirmés avec WA FÀ-KÒ.
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#3a2416]/70">
                Chaque événement a ses quantités, sa durée et son lieu. Votre demande détaillée permet à l’équipe
                de vous répondre avec un devis et des conditions adaptées.
              </p>
            </div>
            <div className="flex h-18 w-18 shrink-0 items-center justify-center rounded-[2rem] border border-[#a3611f]/25 bg-[#a3611f]/8 text-[#a3611f] relative z-10">
              <ShieldCheck size={30} />
            </div>
            <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-[#a3611f]/12 blur-[120px]" />
          </Reveal>
        </div>
      </section>

      <section id="catalogue-location" className="section-space scroll-mt-24 border-y border-cream/10 bg-night/50">
        <div className="shell">
          <SectionHeading
            eyebrow="Catalogue des accessoires"
            title={<>Des pièces choisies pour <span className="text-gold">le partage</span></>}
            description="Sélectionnez « Demander une location » pour préciser la quantité, la date, le type d’événement et vos coordonnées."
          />
          <div className="mt-14">
            <RentalCatalog accessories={accessories} />
          </div>
        </div>
      </section>

      <section className="section-light relative overflow-hidden border-t border-[#3a2416]/10 pb-28">
        <div className="pattern-diamonds-dark pattern-fade absolute inset-0 opacity-50" />
        <div className="shell relative">
          <SectionHeading
            eyebrow="Comment ça marche"
            title={<>Une demande <span className="text-[#a3611f]">en trois étapes</span></>}
            align="center"
          />
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              {
                icon: CalendarDays,
                title: "1. Décrivez l’événement",
                text: "Date d’utilisation, type de manifestation, quantité souhaitée et précisions utiles.",
              },
              {
                icon: MessageCircle,
                title: "2. Envoyez sur WhatsApp",
                text: "Le message prérempli reprend toutes les informations de votre demande de location.",
              },
              {
                icon: CheckCircle2,
                title: "3. Recevez la confirmation",
                text: "WA FÀ-KÒ vérifie la disponibilité, communique le tarif et précise les conditions.",
              },
            ].map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title} delay={index * 0.08} className="h-full">
                  <div className="card-light card-light-hover h-full p-8">
                    <span className="grid h-14 w-14 place-items-center rounded-[2rem] border border-[#a3611f]/25 bg-[#a3611f]/8 text-[#a3611f]">
                      <Icon size={24} />
                    </span>
                    <h3 className="font-display mt-7 text-2xl font-semibold text-[#26160c]">{step.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-[#3a2416]/70">{step.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-light relative overflow-hidden border-t border-[#3a2416]/10 pb-28">
        <div className="pattern-diamonds-dark pattern-fade absolute inset-0 opacity-50" />
        <div className="shell relative">
          <Reveal className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <span className="eyebrow eyebrow-dark">Un accompagnement complet ?</span>
              <h2 className="display-title mt-5 text-[clamp(2.2rem,4.5vw,3.6rem)] text-[#26160c]">
                Boissons, coffrets et prestations
              </h2>
              <p className="lede-dark mt-4 max-w-xl">Associez la location d’accessoires à une prestation événementielle WA FÀ-KÒ.</p>
            </div>
            <Link href="/a-propos#prestations" className="btn btn-dark">Découvrir les prestations <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
