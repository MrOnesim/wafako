import { auth } from "@/auth";
import { db } from "@/db";
import { ensureRequestTables } from "@/db/ensure";
import { orderRequests } from "@/db/schema";
import { clean, isPhone, isReceptionMode, positiveInt } from "@/lib/validation";
import { sendOrderConfirmationEmail, sendAdminOrderNotification } from "@/lib/email";
import { sendOrderSms } from "@/lib/sms";
import { sendOrderWhatsAppBusiness } from "@/lib/whatsapp-business";
import { desc } from "drizzle-orm";

export const runtime = "nodejs";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user) {
      return Response.json({ ok: false, error: "Authentification requise." }, { status: 401 });
    }
    if (session.user.role !== "admin") {
      return Response.json({ ok: false, error: "Accès réservé à l’administration." }, { status: 403 });
    }
    await ensureRequestTables();
    const orders = await db
      .select()
      .from(orderRequests)
      .orderBy(desc(orderRequests.createdAt));
    return Response.json({ ok: true, orders });
  } catch (error) {
    console.error("orders GET error", error);
    return Response.json({ ok: false, error: "Erreur lors de la récupération." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    const itemType = clean(body.itemType, 20) === "boisson" ? "boisson" : "coffret";
    const itemSlug = clean(body.itemSlug, 120);
    const itemName = clean(body.itemName, 180);
    const priceLabel = clean(body.priceLabel, 120);
    const quantity = positiveInt(body.quantity);
    const receptionMode = isReceptionMode(body.receptionMode) ? body.receptionMode : "livraison";
    const deliveryAddress = clean(body.deliveryAddress, 500);
    const customerName = clean(body.customerName, 120);
    const phone = clean(body.phone, 40);
    const notes = clean(body.notes, 2000);
    const userId = body.userId ? Number(body.userId) : null;

    if (!itemSlug || !itemName || !customerName || !isPhone(phone)) {
      return Response.json(
        { ok: false, error: "Merci de renseigner votre nom et un numéro de téléphone valide." },
        { status: 400 },
      );
    }

    if (receptionMode === "livraison" && !deliveryAddress) {
      return Response.json(
        { ok: false, error: "Merci d’indiquer votre quartier ou votre adresse de livraison." },
        { status: 400 },
      );
    }

    await ensureRequestTables();
    const [inserted] = await db.insert(orderRequests).values({
      itemType,
      itemSlug,
      itemName,
      priceLabel: priceLabel || "Prix sur confirmation",
      quantity,
      receptionMode,
      deliveryAddress,
      customerName,
      phone,
      notes,
      userId,
      status: "pending",
    }).returning();

    // Envoi des emails, SMS et WhatsApp Business (en arrière-plan)
    void (async () => {
      try {
        const adminEmail = process.env.ADMIN_EMAIL || process.env.SMTP_USER;
        if (adminEmail) {
          await sendAdminOrderNotification({
            to: adminEmail,
            customerName,
            items: [{ itemName, quantity, priceLabel }],
            receptionMode,
            deliveryAddress,
            orderId: inserted.id,
            phone,
            notes,
          });
        }
        await sendOrderConfirmationEmail({
          to: customerName.includes("@") ? customerName : "",
          customerName,
          items: [{ itemName, quantity, priceLabel }],
          receptionMode,
          deliveryAddress,
          orderId: inserted.id,
        });
        await sendOrderSms({
          to: phone,
          customerName,
          orderId: inserted.id,
          items: [{ itemName, quantity }],
          receptionMode,
        });
        await sendOrderWhatsAppBusiness({
          to: phone,
          customerName,
          orderId: inserted.id,
          items: [{ itemName, quantity }],
          receptionMode,
          phoneNumber: phone,
        });
      } catch (notifyError) {
        console.error("Notification sending error", notifyError);
      }
    })();

    return Response.json({ ok: true, message: "Votre demande de commande a été enregistrée.", orderId: inserted.id });
  } catch (error) {
    console.error("orders POST error", error);
    return Response.json(
      { ok: false, error: "La demande n’a pas pu être enregistrée. Merci de réessayer." },
      { status: 500 },
    );
  }
}
