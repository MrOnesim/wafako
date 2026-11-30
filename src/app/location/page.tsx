import type { Metadata } from "next";
import { ArrowRight, CalendarDays, CheckCircle2, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/brand-icon";
import { MarqueeBand } from "@/components/marquee-band";
import { PageHero } from "@/components/page-hero";
import { RentalCatalog } from "@/components/rental-catalog";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { VideoPlayer } from "@/components/video-player";
import { WhatsAppLink } from "@/components/whatsapp-link";
import {
  accessories,
  rentalComboNote,
  rentalTariffNote,
  rentalTariffs,
} from "@/data/catalog";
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
        description="Les tarifs indiqués sont les prix de location par pièce, sauf pour les ensembles précisés."
        image="/images/accessoires-calebasses.jpg"
        imageAlt="Calebasses traditionnelles proposées à la location par WA FÀ-KÒ"
        breadcrumbs={[{ label: "Accueil", href: "/" }, { label: "Location" }]}
        stats={[
          { value: "03", label: "Univers" },
          { value: "200 F", label: "Par pièce" },
          { value: "Cotonou", label: "Bénin" },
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
                overlayClassName="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent"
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

      <section id="tarifs" className="section-light relative overflow-hidden border-t border-cocoa/10 pb-28 scroll-mt-24">
        <div className="pattern-diamonds-dark pattern-fade absolute inset-0 opacity-50" />
        <div className="shell relative">
          <Reveal>
            <span className="eyebrow eyebrow-dark">Location · Tarifs</span>
            <h2 className="font-display mt-5 text-[clamp(2rem,4vw,3rem)] leading-tight text-heading">
              TARIFS DE LOCATION – WA FÀ-KÔ
            </h2>
            <p className="lede-dark mt-5 max-w-3xl leading-relaxed">Voici nos tarifs de location de matériel :</p>
          </Reveal>

          <div className="tariff-table mt-12">
            {rentalTariffs.map((tariff, index) => {
              const [rawPrice, ...labelParts] = tariff.split(":");
              return (
                <Reveal key={tariff} delay={index * 0.04}>
                  <div className="tariff-row">
                    <span className="tariff-price">{rawPrice.trim()}</span>
                    <span className="tariff-label">{labelParts.join(":").trim()}</span>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.1}>
            <div className="panel-light mt-10 flex flex-col gap-6 p-8 lg:flex-row lg:items-center lg:justify-between lg:p-12">
              <div className="max-w-3xl space-y-4 text-sm leading-7 text-cocoa/75">
                <p>{rentalTariffNote}</p>
                <p>{rentalComboNote}</p>
              </div>
              <div className="flex h-18 w-18 shrink-0 items-center justify-center rounded-[2rem] border border-amber/25 bg-amber/8 text-amber">
                <ShieldCheck size={30} />
              </div>
            </div>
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

      <section className="section-light relative overflow-hidden border-t border-cocoa/10 pb-28">
        <div className="pattern-diamonds-dark pattern-fade absolute inset-0 opacity-50" />
        <div className="shell relative">
          <SectionHeading
            eyebrow="Comment ça marche"
            title={<>Une demande <span className="text-amber">en trois étapes</span></>}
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
                icon: WhatsAppIcon,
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
                    <span className="grid h-14 w-14 place-items-center rounded-[2rem] border border-amber/25 bg-amber/8 text-amber">
                      <Icon size={24} />
                    </span>
                    <h3 className="font-display mt-7 text-2xl font-semibold text-heading">{step.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-cocoa/70">{step.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-light relative overflow-hidden border-t border-cocoa/10 pb-28">
        <div className="pattern-diamonds-dark pattern-fade absolute inset-0 opacity-50" />
        <div className="shell relative">
          <Reveal className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <span className="eyebrow eyebrow-dark">Un accompagnement complet ?</span>
              <h2 className="display-title mt-5 text-[clamp(2.2rem,4.5vw,3.6rem)] text-heading">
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
