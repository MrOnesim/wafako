import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";

type Crumb = { label: string; href?: string };
type HeroStat = { value: string; label: string };

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  image: string;
  imageAlt: string;
  actions?: ReactNode;
  breadcrumbs?: Crumb[];
  stats?: HeroStat[];
};

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  actions,
  breadcrumbs,
  stats,
}: PageHeroProps) {
  return (
    <section className="page-hero hero-vignette relative isolate overflow-hidden border-b border-cream/10">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="page-hero__image object-cover object-center opacity-50"
      />
      <div className="page-hero__overlay hero-overlay absolute inset-0" />
      <div className="grain absolute inset-0" />
      <div className="pattern-diamonds pattern-fade absolute inset-0 opacity-55" />
      <div className="page-hero__content shell relative z-10 py-20 lg:py-28">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <Reveal>
            <nav aria-label="Fil d’Ariane" className="mb-10 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-cream/15 bg-ink/60 px-5 py-2.5 text-xs text-cream/60 backdrop-blur-md">
              {breadcrumbs.map((crumb, index) => (
                <span key={crumb.label} className="flex items-center gap-2">
                  {index > 0 && <ChevronRight size={12} className="text-gold/70" />}
                  {crumb.href ? (
                    <Link href={crumb.href} className="transition-colors hover:text-gold">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="font-bold text-gold">{crumb.label}</span>
                  )}
                </span>
              ))}
            </nav>
          </Reveal>
        )}

        <div className="max-w-4xl">
          <Reveal>
            <span className="eyebrow">{eyebrow}</span>
            <h1 className="page-hero__title display-title mt-7 text-[clamp(3rem,7vw,6rem)] text-cream text-balance leading-[1.05]">
              {title}
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lede mt-7 max-w-2xl leading-relaxed">{description}</p>
          </Reveal>
          {stats && stats.length > 0 && (
            <Reveal delay={0.18}>
              <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
                {stats.map((stat) => (
                  <div key={stat.label} className="glass rounded-[1.3rem] p-4 text-center sm:rounded-[2rem] sm:p-5 lg:p-6">
                    <dd className="font-display text-xl font-bold text-gold sm:text-2xl lg:text-3xl">
                      {stat.value}
                    </dd>
                    <dt className="mt-2 block text-[0.62rem] font-bold uppercase tracking-[0.12em] text-cream/55 sm:text-[0.68rem]">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </Reveal>
          )}
          {actions && (
            <Reveal delay={0.26}>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">{actions}</div>
            </Reveal>
          )}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-10 flex items-center justify-center gap-4 px-6 pb-6">
        <span className="tribal-rule w-full max-w-44" />
        <span className="diamond" />
        <span className="tribal-rule w-full max-w-44" />
      </div>
    </section>
  );
}
