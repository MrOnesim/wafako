"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/brand-icon";
import { buildGeneralMessage, whatsappUrl } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={whatsappUrl(buildGeneralMessage("vos offres"))}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Discuter sur WhatsApp"
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.9 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="group fixed bottom-5 right-5 z-[70] flex items-center gap-3 rounded-full border border-cream/20 bg-ink/90 py-3 pl-4 pr-4 shadow-[0_12px_30px_rgba(0,0,0,0.32)] transition-colors hover:border-[#25D366]/60 sm:bottom-7 sm:right-7"
        >
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#25D366]/12 text-[#25D366]">
            <WhatsAppIcon size={21} />
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-gold">
              Réponse rapide
            </span>
            <span className="text-sm font-bold text-cream">Commander sur WhatsApp</span>
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
