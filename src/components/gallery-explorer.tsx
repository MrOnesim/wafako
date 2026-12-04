"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { galleryCategories, galleryItems } from "@/data/gallery";

export function GalleryExplorer() {
  const [filter, setFilter] = useState<(typeof galleryCategories)[number]["value"]>("tous");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = useMemo(
    () => (filter === "tous" ? galleryItems : galleryItems.filter((item) => item.category === filter)),
    [filter],
  );

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (direction: 1 | -1) => {
      setLightbox((current) => {
        if (current === null) return current;
        return (current + direction + filtered.length) % filtered.length;
      });
    },
    [filtered.length],
  );

  useEffect(() => {
    document.body.style.overflow = lightbox !== null ? "hidden" : "";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightbox, close, step]);

  const active = lightbox !== null ? filtered[lightbox] : null;

  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {galleryCategories.map((category) => {
          const count =
            category.value === "tous"
              ? galleryItems.length
              : galleryItems.filter((item) => item.category === category.value).length;
          const isActive = filter === category.value;
          return (
            <button
              key={category.value}
              type="button"
              onClick={() => {
                setFilter(category.value);
                setLightbox(null);
              }}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-extrabold transition-all ${
                isActive
                  ? "border-transparent bg-gradient-to-r from-goldlight to-ochre text-ink shadow-[0_10px_30px_rgba(199,123,39,0.3)]"
                  : "border-cream/15 bg-ink/40 text-cream/65 hover:border-gold/50 hover:text-gold"
              }`}
            >
              {category.label}
              <span className={`rounded-full px-2 py-0.5 text-[0.65rem] ${isActive ? "bg-ink/20" : "bg-cream/8"}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.map((item, index) => (
            <motion.button
              layout
              key={item.src}
              type="button"
              onClick={() => setLightbox(index)}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className={`image-frame image-shade card-hover group relative overflow-hidden rounded-3xl border border-cream/10 text-left ${
                item.wide ? "aspect-[16/10] sm:col-span-2" : "aspect-[4/3]"
              }`}
              aria-label={`Agrandir : ${item.title}`}
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
              <span className="badge absolute left-4 top-4 z-10 bg-ink/70 backdrop-blur-sm">
                {item.categoryLabel}
              </span>
              <span className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full border border-cream/25 bg-ink/70 text-cream opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                <Expand size={15} />
              </span>
              <span className="absolute inset-x-0 bottom-0 z-10 block p-5">
                <span className="font-display block text-xl text-cream">{item.title}</span>
                {item.credit && <span className="mt-1 block text-[0.65rem] text-cream/50">{item.credit}</span>}
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {active && lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/92 p-4 backdrop-blur-md sm:p-8"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) close();
            }}
            role="dialog"
            aria-modal="true"
            aria-label={`Visionneuse : ${active.title}`}
          >
            <motion.figure
              key={active.src}
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-gold/25 bg-night shadow-[0_40px_120px_rgba(0,0,0,0.6)]"
            >
              <div className="relative aspect-[16/10] w-full sm:aspect-[16/9]">
                <Image src={active.src} alt={active.title} fill sizes="100vw" className="object-cover" priority />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-7">
                <div>
                  <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.18em] text-gold">
                    {active.categoryLabel} · {lightbox + 1} / {filtered.length}
                  </p>
                  <p className="font-display mt-1 text-2xl text-cream">{active.title}</p>
                  {active.credit && <p className="mt-1 text-xs text-cream/45">{active.credit}</p>}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Photo précédente"
                    className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 text-cream transition-colors hover:border-gold hover:text-gold"
                  >
                    <ChevronLeft size={19} />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Photo suivante"
                    className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 text-cream transition-colors hover:border-gold hover:text-gold"
                  >
                    <ChevronRight size={19} />
                  </button>
                  <button
                    type="button"
                    onClick={close}
                    aria-label="Fermer la visionneuse"
                    className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-goldlight to-ochre text-ink transition-transform hover:scale-105"
                  >
                    <X size={18} />
                  </button>
                </div>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
