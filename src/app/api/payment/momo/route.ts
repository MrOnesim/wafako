import { randomBytes } from "node:crypto";
import { auth } from "@/auth";
import { drinkFormatOptions, resolveItemLabel, resolveItemPriceXof } from "@/data/catalog";
import { db } from "@/db";
import { ensureRequestTables } from "@/db/ensure";
import { orderPaymentProofs, orderRequests } from "@/db/schema";
import { clean, isPhone, isReceptionMode } from "@/lib/validation";

export const runtime = "nodejs";

const MAX_PROOF_SIZE = 3 * 1024 * 1024;
const PAYMENT_METHODS = [
  { id: "mtn", label: "MTN Mobile Money" },
  { id: "celtiis", label: "Celtiis Cash" },
  { id: "moov", label: "Moov Money" },
] as const;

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

function badRequest(error: string, status = 400) {
  return Response.json({ ok: false, error }, { status });
}

function isSupportedImage(contentType: string, bytes: Buffer) {
  if (contentType === "image/jpeg") {
    return bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }
  if (contentType === "image/png") {
    return bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  }
  if (contentType === "image/webp") {
    return bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP";
  }
  return false;
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const rawItems = formData.get("items");
    if (typeof rawItems !== "string") {
      return badRequest("Le panier est invalide.");
    }

    let parsedItems: unknown;
    try {
      parsedItems = JSON.parse(rawItems);
    } catch {
      return badRequest("Le panier est invalide.");
    }
    if (!Array.isArray(parsedItems) || parsedItems.length === 0 || parsedItems.length > 20) {
      return badRequest("Le panier doit contenir entre 1 et 20 articles.");
    }

    const lines: PricedLine[] = [];
    let subtotalXof = 0;
    for (const rawItem of parsedItems) {
      const item = asRecord(rawItem);
      const itemType: ItemType | null =
        item.itemType === "boisson" || item.itemType === "coffret" ? item.itemType : null;
      const itemSlug = clean(item.itemSlug, 120);
      const quantity = typeof item.quantity === "number" ? item.quantity : Number(item.quantity);
      const submittedFormat = clean(item.format, 120);
      const format = itemType === "boisson"
        ? submittedFormat || drinkFormatOptions[0].id
        : submittedFormat || undefined;

      if (!itemType || !itemSlug || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
        return badRequest("Le panier contient un article invalide.");
      }
      if (
        itemType === "boisson" &&
        !drinkFormatOptions.some((option) => option.id === format || option.label === format)
      ) {
        return badRequest("Le format d’une boisson est invalide.");
      }

      const priceXof = resolveItemPriceXof(itemType, itemSlug, format);
      if (priceXof === null || !Number.isSafeInteger(priceXof) || priceXof <= 0) {
        return badRequest("Les articles sur devis ne peuvent pas être payés par ce parcours.");
      }

      const itemName = resolveItemLabel(itemType, itemSlug, format);
      if (!itemName || itemName === itemSlug) {
        return badRequest("Un article du panier est introuvable.");
      }

      subtotalXof += priceXof * quantity;
      if (!Number.isSafeInteger(subtotalXof)) {
        return badRequest("Le montant de la commande est invalide.");
      }
      lines.push({ itemType, itemSlug, itemName, priceXof, quantity });
    }

    const customerName = clean(formData.get("customerName"), 120);
    const phone = clean(formData.get("phone"), 40);
    const notes = clean(formData.get("notes"), 2000);
    const receptionValue = formData.get("receptionMode");
    const receptionMode = isReceptionMode(receptionValue) ? receptionValue : null;
    const deliveryAddress = clean(formData.get("deliveryAddress"), 500);
    const deliveryZone = clean(formData.get("deliveryZone"), 30);
    const paymentMethodId = clean(formData.get("paymentMethod"), 30);
    const paymentMethod = PAYMENT_METHODS.find((method) => method.id === paymentMethodId);
    const proof = formData.get("proof");

    if (!customerName || !isPhone(phone) || !receptionMode) {
      return badRequest("Merci de renseigner un nom, un téléphone et un mode de réception valides.");
    }
    if (receptionMode === "livraison" && (!deliveryAddress || !["centre", "peripherie"].includes(deliveryZone))) {
      return badRequest("Merci de choisir une zone et une adresse de livraison.");
    }
    if (!paymentMethod) {
      return badRequest("Merci de choisir le réseau Mobile Money utilisé.");
    }
    if (!(proof instanceof File) || proof.size === 0) {
      return badRequest("Ajoutez la capture d’écran du paiement.");
    }
    if (proof.size > MAX_PROOF_SIZE) {
      return badRequest("La capture d’écran ne doit pas dépasser 3 Mo.");
    }

    const proofBytes = Buffer.from(await proof.arrayBuffer());
    if (!isSupportedImage(proof.type, proofBytes)) {
      return badRequest("La preuve doit être une image JPG, PNG ou WebP valide.");
    }

    const deliveryFeeXof =
      receptionMode === "retrait" ? 0 : deliveryZone === "centre" ? 1000 : 2000;
    const totalXof = subtotalXof + deliveryFeeXof;
    if (!Number.isSafeInteger(totalXof) || totalXof <= 0) {
      return badRequest("Le montant de la commande est invalide.");
    }

    const orderRef = `WFK-${Date.now().toString(36).toUpperCase()}-${randomBytes(4).toString("hex").toUpperCase()}`;
    const session = await auth();
    const sessionUserId = Number(session?.user?.id);
    const userId = Number.isSafeInteger(sessionUserId) && sessionUserId > 0 ? sessionUserId : null;
    const rows = lines.map((line) => ({
      itemType: line.itemType,
      itemSlug: line.itemSlug,
      itemName: line.itemName,
      priceLabel: `${new Intl.NumberFormat("fr-FR").format(line.priceXof)} FCFA`,
      quantity: line.quantity,
      receptionMode,
      deliveryAddress,
      customerName,
      phone,
      notes,
      userId,
      status: "pending",
      totalAmount: String(totalXof),
      paymentRef: orderRef,
      paymentMethod: paymentMethod.label,
      paymentStatus: "awaiting_verification",
    }));

    await ensureRequestTables();
    await db.transaction(async (transaction) => {
      await transaction.insert(orderRequests).values(rows);
      await transaction.insert(orderPaymentProofs).values({
        paymentRef: orderRef,
        fileName: "payment-proof",
        contentType: proof.type,
        data: proofBytes.toString("base64"),
      });
    });

    return Response.json({
      ok: true,
      orderRef,
      subtotalXof,
      deliveryFeeXof,
      totalXof,
      paymentMethod: paymentMethod.label,
    });
  } catch (error) {
    console.error("momo order error", error);
    return Response.json(
      { ok: false, error: "La commande n’a pas pu être enregistrée. Merci de réessayer." },
      { status: 500 },
    );
  }
}
