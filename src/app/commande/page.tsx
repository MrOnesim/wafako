import type { Metadata } from "next";
import { CommandeContent } from "./commande-content";

export const metadata: Metadata = {
  title: "Finaliser votre commande — WA FÀ-KÒ",
  description: "Validez votre panier de boissons et coffrets traditionnels WA FÀ-KÒ à Cotonou.",
};

export default function CommandePage() {
  return <CommandeContent />;
}
