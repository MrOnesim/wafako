"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, MessageCircle, Sparkles, User, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { navigation } from "@/data/catalog";
import { buildGeneralMessage, whatsappUrl } from "@/lib/whatsapp";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  const sessionResult = useSession();
  const session = sessionResult?.data;

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? "border-gold/20 bg-ink/92 shadow-[0_18px_50px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
            : "border-cream/10 bg-ink/85 backdrop-blur-xl"
        }`}
      >
        <motion.div
          style={{ scaleX: progress }}
          className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-ochre via-gold to-goldlight"
        />
        <div className="shell flex h-[4.75rem] items-center justify-between gap-4">
          <BrandLogo priority size={52} />

          <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`relative rounded-full px-4 py-2 text-[0.78rem] font-bold transition-colors ${
                  isActive(item.href) ? "text-gold" : "text-cream/65 hover:text-cream"
                }`}
              >
                {item.label}
                {isActive(item.href) && (
                  <motion.span
                    layoutId="nav-dot"
                    className="absolute -bottom-0.5 left-1/2 h-1 w-6 -translate-x-1/2 rounded-full bg-gradient-to-r from-ochre to-gold"
                  />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={whatsappUrl(buildGeneralMessage("vos boissons et vos coffrets"))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold hidden px-5 xl:inline-flex"
            >
              <MessageCircle size={16} />
              Nous écrire
            </a>
            {/* Bouton WhatsApp mobile retiré - le menu mobile contient déjà un bouton WhatsApp */}
            {session?.user ? (
              <Link
                href="/compte"
                className="hidden xl:inline-flex items-center gap-2 rounded-full border border-cream/20 px-4 py-2 text-[0.78rem] font-bold text-cream hover:text-gold hover:border-gold transition-colors"
              >
                <User size={16} /> {session.user.name}
              </Link>
            ) : (
              <>
                <Link
                  href="/connexion"
                  className="hidden xl:inline-flex items-center gap-2 rounded-full border border-cream/20 px-4 py-2 text-[0.78rem] font-bold text-cream hover:text-gold hover:border-gold transition-colors"
                >
                  Se connecter
                </Link>
                <Link
                  href="/inscription"
                  className="hidden xl:inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/6 px-4 py-2 text-[0.78rem] font-bold text-ink hover:bg-gold transition-colors"
                >
                  S’inscrire
                </Link>
              </>
            )}
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              className="inline-grid h-11 w-11 place-items-center rounded-full border border-cream/20 text-cream transition-colors hover:border-gold hover:text-gold lg:hidden"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu - full screen overlay */}
        <AnimatePresence>
          {open && (
            <motion.div
              id="menu-mobile"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 z-[60] bg-ink/98 backdrop-blur-xl lg:hidden"
            >
              <div className="flex h-full flex-col">
                <div className="flex items-center justify-between px-6 py-4 border-b border-cream/10">
                  <BrandLogo size={40} />
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Fermer le menu"
                    className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 text-cream hover:border-gold hover:text-gold transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
                <nav aria-label="Navigation mobile" className="flex-1 overflow-y-auto px-6 py-6">
                  {navigation.map((item, index) => (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * index + 0.08 }}
                    >
                      <Link
                        href={item.href}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={`flex items-center justify-between border-b border-cream/10 py-5 font-display text-2xl ${
                          isActive(item.href) ? "text-gold" : "text-cream"
                        }`}
                        onClick={() => setOpen(false)}
                      >
                        {item.label}
                        <ArrowUpRight size={18} className="opacity-60" />
                      </Link>
                    </motion.div>
                  ))}
                  {session?.user ? (
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
                      <Link
                        href="/compte"
                        className="flex items-center justify-between border-b border-cream/10 py-5 font-display text-2xl text-cream"
                        onClick={() => setOpen(false)}
                      >
                        <span className="flex items-center gap-3">
                          <User size={20} /> {session.user.name}
                        </span>
                        <ArrowUpRight size={18} className="opacity-60" />
                      </Link>
                      <a
                        href="/api/auth/signout?callbackUrl=/"
                        className="flex items-center justify-between border-b border-cream/10 py-5 font-display text-2xl text-cream"
                      >
                        Déconnexion
                        <ArrowUpRight size={18} className="opacity-60" />
                      </a>
                    </motion.div>
                  ) : (
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
                      <Link
                        href="/connexion"
                        className="flex items-center justify-between border-b border-cream/10 py-5 font-display text-2xl text-cream"
                        onClick={() => setOpen(false)}
                      >
                        Se connecter
                        <ArrowUpRight size={18} className="opacity-60" />
                      </Link>
                      <Link
                        href="/inscription"
                        className="flex items-center justify-between border-b border-cream/10 py-5 font-display text-2xl text-cream"
                        onClick={() => setOpen(false)}
                      >
                        S’inscrire
                        <ArrowUpRight size={18} className="opacity-60" />
                      </Link>
                    </motion.div>
                  )}
                  <a
                    href={whatsappUrl(buildGeneralMessage("vos offres"))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold mt-8 w-full"
                  >
                    <MessageCircle size={18} />
                    Commander sur WhatsApp
                  </a>
                </nav>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
