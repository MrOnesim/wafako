import { db } from "@/db";
import { ensureRequestTables } from "@/db/ensure";
import { orderRequests } from "@/db/schema";
import { clean, isPhone, isReceptionMode, positiveInt } from "@/lib/validation";
import { sendOrderConfirmationEmail, sendAdminOrderNotification } from "@/lib/email";
import { sendOrderSms } from "@/lib/sms";
import { sendOrderWhatsAppBusiness } from "@/lib/whatsapp-business";

export const runtime = "nodejs";

type ReservationItem = {
  itemType: string;
  itemSlug: string;
  itemName: string;
  priceLabel: string;
  quantity: number;
};

type ReservationBody = {
  items: ReservationItem[];
  receptionMode: string;
  deliveryAddress: string;
  customerName: string;
  phone: string;
  notes: string;
  userId?: number | null;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as ReservationBody;
    const userId = body.userId ? Number(body.userId) : null;

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return Response.json(
        { ok: false, error: "Votre panier est vide." },
        { status: 400 },
      );
    }

    const receptionMode = isReceptionMode(body.receptionMode) ? body.receptionMode : "livraison";
    if (receptionMode === "livraison" && !body.deliveryAddress) {
      return Response.json(
        { ok: false, error: "Merci d’indiquer votre quartier ou votre adresse de livraison." },
        { status: 400 },
      );
    }
    if (!body.customerName || !isPhone(body.phone)) {
      return Response.json(
        { ok: false, error: "Merci de renseigner votre nom et un numéro de téléphone valide." },
        { status: 400 },
      );
    }

    await ensureRequestTables();

    const inserted = await Promise.all(
      body.items.map((item) => {
        const quantity = positiveInt(item.quantity);
        return db.insert(orderRequests).values({
          itemType: item.itemType === "coffret" ? "coffret" : "boisson",
          itemSlug: clean(item.itemSlug, 120),
          itemName: clean(item.itemName, 180),
          priceLabel: clean(item.priceLabel, 120) || "Prix sur confirmation",
          quantity,
          receptionMode,
          deliveryAddress: clean(body.deliveryAddress, 500),
          customerName: clean(body.customerName, 120),
          phone: clean(body.phone, 40),
          notes: clean(body.notes, 2000),
          userId,
          status: "pending",
        }).returning();
      }),
    );

    const orderIds = inserted.flatMap((result) => result.map((r) => r.id));

    // Envoi des emails et SMS (en arrière-plan, ne bloque pas la réponse)
    void (async () => {
      try {
        const adminEmail = process.env.ADMIN_EMAIL || process.env.SMTP_USER;
        if (adminEmail) {
          await sendAdminOrderNotification({
            to: adminEmail,
            customerName: body.customerName,
            items: body.items.map((i) => ({
              itemName: i.itemName,
              quantity: i.quantity,
              priceLabel: i.priceLabel,
            })),
            receptionMode,
            deliveryAddress: body.deliveryAddress,
            orderId: orderIds[0],
            phone: body.phone,
            notes: body.notes,
          });
        }
        if (body.customerName) {
          await sendOrderConfirmationEmail({
            to: body.customerName.includes("@") ? body.customerName : "",
            customerName: body.customerName,
            items: body.items.map((i) => ({
              itemName: i.itemName,
              quantity: i.quantity,
              priceLabel: i.priceLabel,
            })),
            receptionMode,
            deliveryAddress: body.deliveryAddress,
            orderId: orderIds[0],
          });
        }
        await sendOrderSms({
          to: body.phone,
          customerName: body.customerName,
          orderId: orderIds[0],
          items: body.items.map((i) => ({
            itemName: i.itemName,
            quantity: i.quantity,
          })),
          receptionMode,
        });
        await sendOrderWhatsAppBusiness({
          to: body.phone,
          customerName: body.customerName,
          orderId: orderIds[0],
          items: body.items.map((i) => ({
            itemName: i.itemName,
            quantity: i.quantity,
          })),
          receptionMode,
          phoneNumber: body.phone,
        });
      } catch (notifyError) {
        console.error("Notification sending error", notifyError);
      }
    })();

    return Response.json({
      ok: true,
      message: "Votre réservation a été enregistrée.",
      count: inserted.length,
      orderIds,
    });
  } catch (error) {
    console.error("reservations POST error", error);
    return Response.json(
      { ok: false, error: "La réservation n’a pas pu être enregistrée. Merci de réessayer." },
      { status: 500 },
    );
  }
}
