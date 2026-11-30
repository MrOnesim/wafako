import type { Metadata } from "next";
import { PanierContent } from "./panier-content";

export const metadata: Metadata = {
  title: "Votre panier — WA FÀ-KÒ",
  description: "Composez votre commande de boissons et coffrets traditionnels WA FÀ-KÒ à Cotonou.",
};

type PageProps = {
  searchParams: Promise<{ payment?: string; id?: string }>;
};

export default async function PanierPage({ searchParams }: PageProps) {
  const { payment } = await searchParams;
  const paymentNotice =
    payment === "cancelled"
      ? "Le paiement Fedapay a été annulé. Votre panier est conservé : vous pouvez réessayer ou choisir la confirmation WhatsApp."
      : payment === "error"
        ? "Le paiement n’a pas pu être vérifié. Votre panier est conservé ; contactez-nous si le montant a été débité."
        : undefined;

  return <PanierContent paymentNotice={paymentNotice} />;
}
