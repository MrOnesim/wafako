import type { Metadata } from "next";
import { PanierContent } from "./panier-content";

export const metadata: Metadata = {
  title: "Votre panier — WA FÀ-KÒ",
  description: "Composez votre commande de boissons et coffrets traditionnels WA FÀ-KÒ à Cotonou.",
};

export default function PanierPage() {
  return <PanierContent />;
}
