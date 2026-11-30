import { db } from "@/db";
import { orderRequests } from "@/db/schema";
import { resolveItemLabel, resolveItemPriceXof } from "@/data/catalog";
import {
  createFedapayPayment,
  type FedapayPayment,
} from "@/lib/fedapay";
import { clean, isEmail, isPhone, isReceptionMode } from "@/lib/validation";

export const runtime = "nodejs";

type ItemType = "boisson" | "coffret";

type PricedLine = {
  itemType: ItemType;
  itemSlug: string;
  itemName: string;
  priceXof: number;
  quantity: number;
};

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function badRequest(error: string) {
  return Response.json({ ok: false, error }, { status: 400 });
}

export async function POST(request: Request) {
  try {
    const body = asRecord(await request.json().catch(() => ({})));
    const rawItems = body.items;

    if (!Array.isArray(rawItems) || rawItems.length === 0) {
      return badRequest("Votre panier est vide.");
    }

    const lines: PricedLine[] = [];
    let amountXof = 0;

    for (const rawItem of rawItems) {
      const item = asRecord(rawItem);
      const itemType: ItemType | null =
        item.itemType === "boisson" || item.itemType === "coffret" ? item.itemType : null;
      const itemSlug = clean(item.slug, 120);
      const format = clean(item.format, 120) || undefined;
      const quantity =
        typeof item.quantity === "number" ? item.quantity : Number(item.quantity);

      if (!itemType || !itemSlug || !Number.isInteger(quantity) || quantity < 1) {
        return badRequest("Le panier contient un article invalide.");
      }

      const priceXof = resolveItemPriceXof(itemType, itemSlug, format);
      if (priceXof === null || !Number.isInteger(priceXof) || priceXof <= 0) {
        return badRequest("Le tarif d’un article du panier est indisponible.");
      }

      const itemName = resolveItemLabel(itemType, itemSlug, format);
      if (!itemName) {
        return badRequest("Un article du panier est introuvable.");
      }

      amountXof += priceXof * quantity;
      lines.push({ itemType, itemSlug, itemName, priceXof, quantity });
    }

    if (!Number.isInteger(amountXof) || amountXof <= 0) {
      return badRequest("Le montant de la commande est invalide.");
    }

    const customer = asRecord(body.customer);
    const customerName = clean(customer.name, 120);
    const email = clean(customer.email, 180);
    const phone = clean(customer.phone, 40);
    const notes = clean(body.notes, 2000);
    const receptionMode = isReceptionMode(body.receptionMode) ? body.receptionMode : "livraison";
    const deliveryAddress = clean(body.deliveryAddress, 500);

    if (!customerName || !isEmail(email) || !isPhone(phone)) {
      return badRequest("Merci de renseigner un nom, un email et un numéro de téléphone valides.");
    }
    if (receptionMode === "livraison" && !deliveryAddress) {
      return badRequest("Merci d’indiquer votre quartier ou votre adresse de livraison.");
    }

    const nameParts = customerName.split(/\s+/).filter(Boolean);
    const firstname = nameParts.shift() || customerName;
    const lastname = nameParts.join(" ") || firstname;

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || new URL(request.url).origin;
    const callbackUrl = `${siteUrl.replace(/\/+$/, "")}/api/payment/fedapay/callback`;

    let payment: FedapayPayment;
    try {
      payment = await createFedapayPayment({
        amountXof,
        description: `Commande WA FÀ-KÒ — ${lines.length} article${lines.length > 1 ? "s" : ""}`,
        customer: { firstname, lastname, email, phone, country: "bj" },
        callbackUrl,
        metadata: {
          source: "WA FÀ-KÒ",
          customerName,
          receptionMode,
          items: lines
            .map((line) => `${line.itemName} (${line.quantity} × ${line.priceXof} FCFA)`)
            .join(" | "),
        },
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Impossible de créer le paiement Fedapay.";
      console.error("fedapay payment error", message);
      return Response.json({ ok: false, error: message }, { status: 502 });
    }

    const rows = lines.map((line) => ({
      itemType: line.itemType,
      itemSlug: line.itemSlug,
      itemName: line.itemName,
      priceLabel: `${line.priceXof} FCFA`,
      quantity: line.quantity,
      receptionMode,
      deliveryAddress,
      customerName,
      phone,
      notes: `${notes}\n[Paiement Fedapay #${payment.transactionId}]`,
      status: "pending",
      paymentRef: String(payment.transactionId),
      paymentStatus: "awaiting",
    }));

    await db.insert(orderRequests).values(rows);

    return Response.json({
      ok: true,
      url: payment.url,
      transactionId: payment.transactionId,
      amountXof,
    });
  } catch (error) {
    console.error(
      "fedapay checkout error",
      error instanceof Error ? error.message : "Erreur inconnue",
    );
    return Response.json(
      { ok: false, error: "La demande de paiement n’a pas pu être enregistrée." },
      { status: 500 },
    );
  }
}
