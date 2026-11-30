"use client";

import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const numberFormatter = new Intl.NumberFormat("fr-FR");

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;

    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);

    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);

  return matches;
}

type ParallaxImageProps = {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  speed?: number;
  priority?: boolean;
  sizes?: string;
  overlayClassName?: string;
};

export function ParallaxImage({
  src,
  alt,
  className,
  imageClassName,
  speed = 0.18,
  priority = false,
  sizes = "100vw",
  overlayClassName,
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion() === true;
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const magnitude = Math.min(1, Math.max(0, speed));
  const shift = magnitude * 120;
  const y = useTransform(scrollYProgress, [0, 1], [shift, -shift]);
  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [1 + magnitude * 0.12, 1 + magnitude * 0.24, 1 + magnitude * 0.12],
  );

  const overlay = overlayClassName?.trim();

  return (
    <div
      ref={containerRef}
      className={`relative isolate overflow-hidden bg-ink ${className ?? ""}`}
    >
      <motion.div
        className="absolute inset-0"
        style={reduced ? undefined : { y, scale }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={`object-cover object-center ${imageClassName ?? ""}`}
        />
      </motion.div>
      {overlay && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${overlay}`}
        />
      )}
    </div>
  );
}

type ScrollRevealTextProps = {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  as?: "h1" | "h2" | "p" | "span";
};

const wordVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE },
  },
};

export function ScrollRevealText({
  text,
  className,
  wordClassName,
  delay = 0,
  as = "p",
}: ScrollRevealTextProps) {
  const reduced = useReducedMotion() === true;
  const words = text.trim().split(/\s+/).filter(Boolean);
  const StaticTag = as;
  const MotionTag =
    as === "h1"
      ? motion.h1
      : as === "h2"
        ? motion.h2
        : as === "span"
          ? motion.span
          : motion.p;

  if (reduced) {
    return <StaticTag className={className}>{text}</StaticTag>;
  }

  if (words.length === 0) {
    return <StaticTag className={className} />;
  }

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
    >
      <span className="sr-only">{text}</span>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <motion.span
            aria-hidden="true"
            variants={wordVariants}
            className={`inline-block will-change-transform ${wordClassName ?? ""}`}
          >
            {word}
          </motion.span>
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </MotionTag>
  );
}

type StoryChapter = {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
};

type StickyStoryProps = {
  chapters: StoryChapter[];
  className?: string;
};

function ChapterCard({ chapter }: { chapter: StoryChapter }) {
  return (
    <article className="glass overflow-hidden rounded-[1.75rem]">
      <div className="relative aspect-[4/3] overflow-hidden bg-ink">
        <Image
          src={chapter.image}
          alt={chapter.imageAlt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="p-6 sm:p-8">
        <span className="eyebrow">{chapter.eyebrow}</span>
        <h3 className="display-title mt-4 text-3xl leading-tight text-cream">
          {chapter.title}
        </h3>
        <p className="lede mt-4 text-sm sm:text-base">{chapter.text}</p>
      </div>
    </article>
  );
}

export function StickyStory({ chapters, className }: StickyStoryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion() === true;
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (reduced || !isDesktop || chapters.length < 2) return;
    const next = Math.min(
      chapters.length - 1,
      Math.max(0, Math.floor(progress * chapters.length)),
    );
    setActive(next);
  });

  if (chapters.length === 0) return null;

  const stacked = (
    <div className="shell grid gap-6 py-16 sm:grid-cols-2 sm:gap-8">
      {chapters.map((chapter) => (
        <ChapterCard key={chapter.id} chapter={chapter} />
      ))}
    </div>
  );

  if (reduced) {
    return (
      <section className={`relative ${className ?? ""}`}>
        {stacked}
      </section>
    );
  }

  const current = chapters[Math.min(active, chapters.length - 1)];

  return (
    <>
      <section
        ref={sectionRef}
        className={`relative hidden min-h-[320vh] md:block ${className ?? ""}`}
      >
        <div className="sticky top-0 grid h-screen grid-cols-2 overflow-hidden border-y border-cream/10 bg-ink">
          <div className="relative h-full overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.8, ease: EASE }}
              >
                <Image
                  src={current.image}
                  alt={current.imageAlt}
                  fill
                  priority={active === 0}
                  sizes="50vw"
                  className="object-cover object-center"
                />
              </motion.div>
            </AnimatePresence>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/10 via-transparent to-ink/80"
            />
          </div>

          <div className="relative flex h-full flex-col justify-center border-l border-cream/10 px-[clamp(2rem,5vw,6rem)]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease: EASE }}
              >
                <span className="eyebrow">{current.eyebrow}</span>
                <h3 className="display-title mt-6 text-[clamp(2rem,4vw,3.6rem)] leading-[1.08] text-cream text-balance">
                  {current.title}
                </h3>
                <p className="lede mt-6 max-w-xl">{current.text}</p>
              </motion.div>
            </AnimatePresence>

            <div
              aria-hidden="true"
              className="absolute bottom-10 left-[clamp(2rem,5vw,6rem)] flex gap-2"
            >
              {chapters.map((chapter, index) => (
                <span
                  key={chapter.id}
                  className={`h-[2px] w-8 transition-colors duration-500 ${
                    index === active ? "bg-gold" : "bg-cream/20"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={`relative md:hidden ${className ?? ""}`}>
        {stacked}
      </section>
    </>
  );
}

type RailItem = {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  content?: ReactNode;
};

type HorizontalRailProps = {
  items: RailItem[];
  className?: string;
};

function RailCard({ item, stacked = false }: { item: RailItem; stacked?: boolean }) {
  return (
    <article
      className={`glass flex h-full shrink-0 flex-col overflow-hidden rounded-[1.75rem] ${
        stacked ? "w-full" : "w-[min(78vw,28rem)]"
      }`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-ink/60">
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          sizes={stacked ? "100vw" : "28rem"}
          className="object-cover object-center"
        />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <span className="eyebrow">{item.eyebrow}</span>
        <h3 className="display-title mt-4 text-2xl leading-tight text-cream">
          {item.title}
        </h3>
        <p className="lede mt-3 text-sm">{item.text}</p>
        {item.content ? <div className="mt-5">{item.content}</div> : null}
      </div>
    </article>
  );
}

export function HorizontalRail({ items, className }: HorizontalRailProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion() === true;
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const [maxShift, setMaxShift] = useState(0);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, (progress) => -maxShift * progress);

  useEffect(() => {
    if (reduced || !isDesktop || items.length === 0) return;

    const measure = () => {
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (!track || !viewport) return;
      setMaxShift(Math.max(0, track.scrollWidth - viewport.clientWidth));
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [isDesktop, items.length, reduced]);

  if (items.length === 0) return null;

  const stacked = (
    <div className="shell grid gap-6 py-16 sm:grid-cols-2">
      {items.map((item) => (
        <RailCard key={item.id} item={item} stacked />
      ))}
    </div>
  );

  if (reduced) {
    return (
      <section className={`relative ${className ?? ""}`}>
        {stacked}
      </section>
    );
  }

  return (
    <>
      <section
        ref={sectionRef}
        className={`relative hidden w-full overflow-x-hidden md:block ${className ?? ""}`}
        style={{ height: `calc(100vh + ${items.length * 70}vh)` }}
      >
        <div ref={viewportRef} className="sticky top-0 h-screen overflow-hidden bg-ink">
          <div
            aria-hidden="true"
            className="pattern-diamonds pointer-events-none absolute inset-0 opacity-20"
          />
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="relative flex h-full w-max items-center gap-6 px-6 md:gap-8 md:px-10"
          >
            {items.map((item) => (
              <RailCard key={item.id} item={item} />
            ))}
          </motion.div>

          <div className="pointer-events-none absolute bottom-8 left-10 right-10 z-10">
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-cream/15">
              <motion.div
                className="h-full origin-left bg-gold"
                style={{ scaleX: scrollYProgress }}
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-[0.65rem] font-bold uppercase tracking-[0.2em] text-cream/55">
              <span>01</span>
              <span>{String(items.length).padStart(2, "0")}</span>
            </div>
          </div>
        </div>
      </section>

      <section className={`relative md:hidden ${className ?? ""}`}>
        {stacked}
      </section>
    </>
  );
}

type CountUpProps = {
  value: number;
  suffix?: string;
  duration?: number;
};

export function CountUp({ value, suffix = "", duration = 1.6 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion() === true;
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) =>
    numberFormatter.format(Math.round(latest)),
  );

  useEffect(() => {
    if (reduced) {
      count.set(value);
      return;
    }
    if (!inView) return;

    const controls = animate(count, value, {
      duration: Math.max(0.01, duration),
      ease: EASE,
    });
    return () => controls.stop();
  }, [count, duration, inView, reduced, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {reduced ? (
        <>
          {numberFormatter.format(value)}
          {suffix}
        </>
      ) : (
        <>
          <motion.span>{rounded}</motion.span>
          {suffix}
        </>
      )}
    </span>
  );
}

type TiltCardProps = {
  children: ReactNode;
  className?: string;
};

export function TiltCard({ children, className }: TiltCardProps) {
  const reduced = useReducedMotion() === true;
  const supportsHover = useMediaQuery("(hover: hover) and (pointer: fine)");
  const disabled = reduced || !supportsHover;
  const rotateX = useSpring(0, { stiffness: 240, damping: 24, mass: 0.4 });
  const rotateY = useSpring(0, { stiffness: 240, damping: 24, mass: 0.4 });

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (disabled || event.pointerType === "touch") return;

    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    rotateY.set(x * 8);
    rotateX.set(-y * 8);
  };

  return (
    <motion.div
      className={`[perspective:1200px] ${className ?? ""}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
      onBlur={reset}
      style={
        disabled
          ? undefined
          : { rotateX, rotateY, transformStyle: "preserve-3d" }
      }
    >
      {children}
    </motion.div>
  );
}

type MarqueeLineProps = {
  text: string;
  className?: string;
  reverse?: boolean;
};

export function MarqueeLine({ text, className, reverse = false }: MarqueeLineProps) {
  const reduced = useReducedMotion() === true;

  if (!text.trim()) return null;

  const shellClass = `marquee group flex items-center overflow-hidden whitespace-nowrap border-y border-gold/20 bg-gradient-to-r from-ink via-night to-ink py-4 ${className ?? ""}`;
  const textClass =
    "font-display text-lg italic tracking-wide text-cream/85 md:text-xl";

  if (reduced) {
    return (
      <div className={shellClass} aria-label={text}>
        <span className="flex shrink-0 items-center gap-10 px-6" aria-hidden="true">
          <span className={textClass}>{text}</span>
          <span className="diamond" />
        </span>
      </div>
    );
  }

  const renderUnit = (key: string) => (
    <span key={key} className="flex shrink-0 items-center gap-10 pr-10">
      <span className={textClass}>{text}</span>
      <span className="diamond" aria-hidden="true" />
    </span>
  );

  return (
    <div className={shellClass} aria-label={text}>
      <div
        aria-hidden="true"
        className="marquee-track group-hover:[animation-play-state:paused]"
        style={{ animationDirection: reverse ? "reverse" : "normal" }}
      >
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center">
            {Array.from({ length: 4 }, (_, index) =>
              renderUnit(`${half}-${index}`),
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
