import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { CartProvider } from "@/components/cart-provider";
import { SessionWrapper } from "@/components/session-wrapper";
import { CustomCursor } from "@/components/custom-cursor";
import { ToastProvider } from "@/components/toast-provider";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { PageTransition } from "@/components/page-transition";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Fraunces, Manrope } from "next/font/google";
import { brand } from "@/data/catalog";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://wa-fa-ko-website.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "WA FÀ-KÒ — La référence en boissons traditionnelles à Cotonou",
    template: "%s | WA FÀ-KÒ",
  },
  description:
    "WA FÀ-KÒ valorise les boissons traditionnelles béninoises à Cotonou : Atan tchéké, Tchakpalo vivi, Tchoukoutou boss, coffrets, prestations événementielles et location d’accessoires.",
  keywords: [
    "WA FÀ-KÒ",
    "wafako",
    "boissons traditionnelles Bénin",
    "boissons traditionnelles Cotonou",
    "Atan tchéké",
    "Tchakpalo vivi",
    "Tchoukoutou boss",
    "coffrets cadeaux Cotonou",
    "location calebasses Cotonou",
    "prestations événementielles Bénin",
    "location accessoires traditionnels Cotonou",
    "boisson traditionnelle béninoise",
    "coffret cadeau Bénin",
    "dégustation traditionnelle Cotonou",
    "patrimoine culturel béninois",
  ],
  applicationName: brand.name,
  authors: [{ name: brand.name }],
  creator: brand.name,
  publisher: brand.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_BJ",
    siteName: brand.name,
    title: "WA FÀ-KÒ — La tradition dans chaque dégustation",
    description:
      "Boissons traditionnelles, coffrets et prestations événementielles à Cotonou. L’authenticité de nos traditions, le plaisir de les partager.",
    url: siteUrl,
    images: [{ url: "/images/hero-image.jpg", width: 1200, height: 630, alt: "Univers des boissons traditionnelles WA FÀ-KÒ" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "WA FÀ-KÒ — La tradition dans chaque dégustation",
    description: "Boissons traditionnelles, coffrets et prestations événementielles à Cotonou, Bénin.",
    images: ["/images/hero-image.jpg"],
  },
  robots: { index: true, follow: true },
  verification: { google: "11gI3nTjwYDuxPCQ6pVSWCmCPrJijAS7FrPpPvFPY0s" },
  icons: { icon: "/images/logo-compact.png", shortcut: "/images/logo-compact.png", apple: "/images/logo-compact.png" },
};

export const viewport: Viewport = {
  themeColor: "#100B08",
  colorScheme: "light dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brand.name,
    alternateName: "WA FÀ-KÒ",
    slogan: brand.signature,
    url: siteUrl,
    email: brand.email,
    telephone: brand.phoneDisplay,
    image: `${siteUrl}/images/logo-officiel.png`,
    logo: `${siteUrl}/images/logo-officiel.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Cotonou",
      addressCountry: "BJ",
    },
    areaServed: "Cotonou, Bénin",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: brand.phoneDisplay,
      email: brand.email,
      availableLanguage: "French",
    },
  };

  return (
    <html lang="fr" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="bg-ink font-sans text-cream antialiased">
        <a href="#contenu" className="skip-link">Aller au contenu</a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: brand.name,
              url: siteUrl,
              inLanguage: "fr-BJ",
              potentialAction: {
                "@type": "SearchAction",
                target: `${siteUrl}/boissons?q={search_term_string}`,
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
        <SessionWrapper>
          <ToastProvider>
            <CustomCursor />
            <SiteHeader />
            <CartProvider>
              <PageTransition>{children}</PageTransition>
            </CartProvider>
            <SiteFooter />
            <FloatingWhatsApp />
          </ToastProvider>
        </SessionWrapper>
      </body>
    </html>
  );
}
