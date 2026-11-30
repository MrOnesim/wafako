"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowRight, ChevronDown, MousePointer2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { useMediaQuery } from "@/components/motion-kit";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export type CatalogStageItem = {
  id: string;
  category: "Boissons" | "XWÉ FÀ";
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  price: string;
  href: string;
};

type CatalogStageProps = {
  items: CatalogStageItem[];
};

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function CardBody({ item, index }: { item: CatalogStageItem; index: number }) {
  return (
    <>
      <div className="relative h-[58%] min-h-0 overflow-hidden rounded-[1.6rem] border border-cream/10 bg-ink">
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          sizes="(max-width: 1024px) 50vw, 38vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/5 to-transparent" />
        <span className="absolute left-5 top-5 rounded-full border border-gold/30 bg-ink/70 px-3 py-1.5 text-[0.62rem] font-extrabold uppercase tracking-[0.18em] text-gold backdrop-blur-md">
          {item.category}
        </span>
        <span className="big-number absolute bottom-3 right-5 text-6xl text-cream/25">
          {pad(index + 1)}
        </span>
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <span className="eyebrow">{item.eyebrow}</span>
        <h3 className="font-display mt-2.5 text-2xl font-semibold leading-tight text-cream sm:text-[1.7rem]">
          {item.title}
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-6 text-cream/65">{item.text}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="text-sm font-bold text-gold">{item.price}</span>
          <Link href={item.href} className="link-line">
            Découvrir <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </>
  );
}

function CatalogIntro({
  active,
  total,
  isInteractive,
  onSelect,
}: {
  active: number;
  total: number;
  isInteractive: boolean;
  onSelect?: (index: number) => void;
}) {
  return (
    <div className="relative">
      <span className="eyebrow">La collection WA FÀ-KÒ</span>
      <h2 className="display-title mt-5 text-[clamp(2.6rem,4.8vw,4.5rem)] leading-[1.03] text-cream text-balance">
        Elle fait dialoguer
        <br />
        authenticité et modernité
        <br />
        <span className="gold-text shimmer-text display-italic">dans un univers où chaque détail a son importance.</span>
      </h2>
      <p className="lede mt-6 max-w-xl">
        Parce que chaque moment mérite une expérience particulière, WEFA se décline en quatre formules :
      </p>

      {isInteractive ? (
        <>
          <div className="mt-10 hidden lg:block">
            <p className="field-label mb-3">Parcourir la collection</p>
            <ul className="space-y-0.5">
              {Array.from({ length: total }).map((_, index) => (
                <li key={index}>
                  <button
                    type="button"
                    onClick={() => onSelect?.(index)}
                    className={`group flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-left text-sm transition-colors ${
                      active === index ? "text-gold" : "text-cream/55 hover:text-cream"
                    }`}
                  >
                    <span className="mono text-[0.65rem] font-bold tracking-widest text-cream/35">
                      {pad(index + 1)}
                    </span>
                    <span className={`h-px flex-1 transition-colors ${active === index ? "bg-gold/70" : "bg-cream/12"}`} />
                    <span className="font-semibold">{index < 3 ? "Boisson" : "XWÉ FÀ"}</span>
                    <ArrowRight
                      size={13}
                      className={`transition-transform ${active === index ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"}`}
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-9 flex items-center gap-2 text-[0.66rem] font-bold uppercase tracking-[0.18em] text-cream/45">
            <MousePointer2 size={15} className="text-gold" /> Défilez pour explorer
            <ChevronDown size={14} className="animate-bounce text-gold" />
          </p>
        </>
      ) : null}
    </div>
  );
}

function StaticCatalog({ items }: CatalogStageProps) {
  return (
    <section className="relative overflow-hidden border-y border-cream/10 bg-ink py-20 lg:py-28">
      <div className="pattern-diamonds pointer-events-none absolute inset-0 opacity-20" />
      <div className="shell relative">
        <CatalogIntro active={0} total={items.length} isInteractive={false} />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: EASE, delay: (index % 3) * 0.08 }}
              className="glass flex min-h-[30rem] flex-col overflow-hidden rounded-[1.85rem] border border-cream/12 p-3"
            >
              <CardBody item={item} index={index} />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function StageCard({
  item,
  index,
  total,
  progress,
  active,
}: {
  item: CatalogStageItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  active: boolean;
}) {
  const step = total > 1 ? 1 / (total - 1) : 1;
  const center = index * step;

  const opacity = useTransform(progress, (latest) => {
    const distance = Math.abs(latest - center) / step;
    return Math.max(0, 1 - distance);
  });
  const x = useTransform(progress, (latest) => {
    const offset = Math.max(-1, Math.min(1, (latest - center) / step));
    return -offset * 120;
  });
  const scale = useTransform(progress, (latest) => {
    const distance = Math.min(1, Math.abs(latest - center) / step);
    return 1 - distance * 0.06;
  });
  const rotateY = useTransform(progress, (latest) => {
    const offset = Math.max(-1, Math.min(1, (latest - center) / step));
    return -offset * 9;
  });

  return (
    <motion.article
      style={{ opacity, x, scale, rotateY, zIndex: active ? 40 : 20, pointerEvents: active ? "auto" : "none" }}
      className="glass absolute inset-0 flex flex-col overflow-hidden rounded-[1.85rem] border border-cream/12 p-3 shadow-[0_35px_90px_rgba(0,0,0,0.55)]"
    >
      <CardBody item={item} index={index} />
    </motion.article>
  );
}

function StageScroller({ items }: CatalogStageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion() === true;
  const [active, setActive] = useState(0);
  const total = items.length;
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (total <= 1) return;
    const next = Math.max(0, Math.min(total - 1, Math.round(latest * (total - 1))));
    setActive((current) => (current === next ? current : next));
  });

  const glowX = useTransform(scrollYProgress, (latest) => `${18 + latest * 64}%`);

  const goTo = (index: number) => {
    const section = sectionRef.current;
    if (!section || total <= 1) return;
    const start = section.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(0, section.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: start + scrollable * (index / (total - 1)),
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden border-y border-cream/10 bg-ink"
      style={{ height: `calc(100vh + ${total * 48}vh)` }}
    >
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="pattern-diamonds pointer-events-none absolute inset-0 opacity-20" />
        <motion.div
          aria-hidden="true"
          style={{ left: glowX }}
          className="pointer-events-none absolute top-1/2 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.07] blur-[120px]"
        />

        <div className="shell relative grid w-full items-center gap-12 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
          <CatalogIntro active={active} total={total} isInteractive onSelect={goTo} />

          <div
            className="relative mx-auto h-[68vh] max-h-[36rem] min-h-[30rem] w-full max-w-[34rem]"
            style={{ perspective: 1400 }}
          >
            <AnimatePresence>
              <motion.span
                key={active}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.45, ease: EASE }}
                aria-hidden="true"
                className="big-number pointer-events-none absolute -top-6 right-0 z-0 text-[10rem] leading-none text-gold/[0.12]"
              >
                {pad(active + 1)}
              </motion.span>
            </AnimatePresence>

            {items.map((item, index) => (
              <StageCard
                key={item.id}
                item={item}
                index={index}
                total={total}
                progress={scrollYProgress}
                active={active === index}
              />
            ))}

            <div className="pointer-events-none absolute -bottom-9 left-0 right-0 z-50">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-cream/15">
                <motion.div className="h-full origin-left bg-gold" style={{ scaleX: scrollYProgress }} />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[0.64rem] font-bold uppercase tracking-[0.18em] text-cream/50">
                <span>01 · Boissons</span>
                <span className="text-gold">
                  {pad(active + 1)} / {pad(total)}
                </span>
                <span>XWÉ FÀ · {pad(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CatalogStage({ items }: CatalogStageProps) {
  const reduced = useReducedMotion() === true;
  const isStage = useMediaQuery("(min-width: 1024px)") && !reduced;

  if (items.length === 0) return null;

  return isStage ? <StageScroller items={items} /> : <StaticCatalog items={items} />;
}
