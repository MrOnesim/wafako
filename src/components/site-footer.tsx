import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Mail,
  MapPin,
  MessageCircle,
  Music2,
  Phone,
  ThumbsUp,
} from "lucide-react";
import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { brand, navigation, socialLinks } from "@/data/catalog";
import { buildGeneralMessage, whatsappUrl } from "@/lib/whatsapp";

const iconMap = {
  instagram: Camera,
  facebook: ThumbsUp,
  tiktok: Music2,
};

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-gold/15 bg-[#0c0806]">
      <div className="pattern-diamonds absolute inset-0 opacity-35" />
      <div className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full bg-ochre/10 blur-[100px]" />
      <div className="pointer-events-none absolute -left-28 bottom-10 h-72 w-72 rounded-full bg-gold/8 blur-[110px]" />

      <div className="shell relative">
        {/* CTA band */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-cream/10 py-12 md:flex-row md:items-center">
          <div>
            <p className="eyebrow">Prêt à partager la tradition ?</p>
            <h2 className="font-display mt-4 text-[clamp(1.8rem,3.5vw,2.6rem)] font-semibold leading-tight text-cream">
              Commandez vos boissons et coffrets dès aujourd’hui.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappUrl(buildGeneralMessage("une commande"))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              <MessageCircle size={17} /> Commander sur WhatsApp
            </a>
            <Link href="/coffrets" className="btn btn-outline">
              Voir les coffrets <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* Main columns */}
        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr] lg:py-16">
          <div>
            <BrandLogo size={72} />
            <p className="mt-6 max-w-sm font-display text-2xl leading-snug text-cream/90">
              « {brand.baseline} »
            </p>
            <p className="mt-4 max-w-sm text-sm leading-7 muted">
              Boissons traditionnelles, coffrets, prestations événementielles et location d’accessoires
              à Cotonou, au Bénin.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {socialLinks.map((link) => {
                const Icon = iconMap[link.icon as keyof typeof iconMap] ?? ArrowUpRight;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${link.label} — profil officiel WA FÀ-KÒ`}
                    title={`${link.label} — WA FÀ-KÒ`}
                    className="social-link"
                  >
                    <Icon size={17} />
                  </a>
                );
              })}
              <a
                href={whatsappUrl(buildGeneralMessage("vos services"))}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp WA FÀ-KÒ"
                className="social-link border-gold/40 text-gold"
              >
                <MessageCircle size={17} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="field-label">Navigation</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {navigation.map((item) =>
                "children" in item ? (
                  <li key={item.label}>
                    <span className="text-cream/70">{item.label}</span>
                    <ul className="mt-2 space-y-3 pl-3">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link className="footer-link inline-flex items-center gap-1.5" href={child.href}>
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link className="footer-link inline-flex items-center gap-1.5" href={item.href}>
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </div>

          <div>
            <h3 className="field-label">Nous contacter</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Phone size={16} className="mt-0.5 shrink-0 text-gold" />
                <a href={brand.phoneHref} className="footer-link">
                  {brand.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="mt-0.5 shrink-0 text-gold" />
                <a href={brand.emailHref} className="footer-link break-all">
                  {brand.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
                <span className="footer-link">{brand.city}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="field-label">Informations</h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link className="footer-link" href="/mentions-legales">Mentions légales</Link></li>
              <li><Link className="footer-link" href="/confidentialite">Confidentialité</Link></li>
              <li><Link className="footer-link" href="/prestations">Prestations événementielles</Link></li>
              <li><Link className="footer-link" href="/galerie">Galerie photos</Link></li>
              <li><Link className="footer-link" href="/compte">Mon compte</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col gap-3 border-t border-cream/10 py-6 text-xs text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {brand.name}. Tous droits réservés.
          </p>
          <p className="inline-flex items-center gap-1.5">
            Conçu à Cotonou <span className="text-gold">•</span> {brand.signature}
          </p>
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none relative select-none overflow-hidden">
        <p className="watermark whitespace-nowrap pb-2 text-center text-[clamp(3.5rem,12vw,11rem)]">
          WA FÀ-KÒ
        </p>
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0c0806] via-[#0c0806]/70 to-transparent" />
      </div>
    </footer>
  );
}
