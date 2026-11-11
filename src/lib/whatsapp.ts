import { brand } from "@/data/catalog";

export function whatsappUrl(message: string) {
  return `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export type OrderItemType = "coffret" | "boisson";
export type ReceptionMode = "livraison" | "retrait";

export type OrderMessageInput = {
  itemType: OrderItemType;
  itemName: string;
  priceLabel: string;
  quantity: number;
  receptionMode: ReceptionMode;
  deliveryAddress: string;
  customerName: string;
  phone: string;
  notes: string;
};

export function buildOrderMessage(input: OrderMessageInput) {
  const article = input.itemType === "coffret" ? "le coffret" : "la boisson";
  const lines = [
    "Bonjour WA FÀ-KÒ,",
    "",
    `Je souhaite commander ${article} ${input.itemName}.`,
    `Prix affiché : ${input.priceLabel}.`,
    `Quantité souhaitée : ${input.quantity}.`,
    `Mode de réception : ${input.receptionMode === "livraison" ? "LIVRAISON" : "RETRAIT"}.`,
  ];

  if (input.receptionMode === "livraison") {
    lines.push(`Quartier / adresse de livraison : ${input.deliveryAddress || "à préciser"}.`);
    lines.push("Montant de la livraison : selon le quartier, à confirmer par WA FÀ-KÒ.");
  } else {
    lines.push("Lieu de retrait : à confirmer à Cotonou, sur rendez-vous.");
  }

  lines.push(`Informations complémentaires : ${input.notes || "aucune"}.`);
  lines.push(`Nom : ${input.customerName || "à préciser"}.`);
  lines.push(`Téléphone : ${input.phone || "à préciser"}.`);
  lines.push("");
  lines.push("Merci de me communiquer les disponibilités, le montant total et les modalités de confirmation.");
  return lines.join("\n");
}

export type RentalMessageInput = {
  accessoryName: string;
  quantity: number;
  eventDate: string;
  eventType: string;
  customerName: string;
  phone: string;
  notes: string;
};

export function buildRentalMessage(input: RentalMessageInput) {
  return [
    "Bonjour WA FÀ-KÒ,",
    "",
    "Je souhaite faire une demande de location d’accessoire.",
    `Accessoire souhaité : ${input.accessoryName}.`,
    `Quantité : ${input.quantity}.`,
    `Date d’utilisation : ${input.eventDate || "à préciser"}.`,
    `Type d’événement : ${input.eventType || "à préciser"}.`,
    `Informations complémentaires : ${input.notes || "aucune"}.`,
    `Nom : ${input.customerName || "à préciser"}.`,
    `Téléphone : ${input.phone || "à préciser"}.`,
    "",
    "Merci de me confirmer la disponibilité, le tarif et les conditions de location.",
  ].join("\n");
}

export type ContactMessageInput = {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
};

export function buildContactMessage(input: ContactMessageInput) {
  return [
    "Bonjour WA FÀ-KÒ,",
    "",
    `Sujet : ${input.subject}.`,
    input.message,
    "",
    `Nom : ${input.name}.`,
    `Téléphone : ${input.phone || "non renseigné"}.`,
    `E-mail : ${input.email || "non renseigné"}.`,
  ].join("\n");
}

export function buildGeneralMessage(subject: string) {
  return `Bonjour WA FÀ-KÒ,\n\nJe souhaite en savoir plus sur ${subject}. Merci de me recontacter.`;
}
