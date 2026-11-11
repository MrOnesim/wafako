import { db } from "@/db";
import { ensureRequestTables } from "@/db/ensure";
import { rentalRequests } from "@/db/schema";
import { clean, isPhone, positiveInt } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    const accessorySlug = clean(body.accessorySlug, 120);
    const accessoryName = clean(body.accessoryName, 180);
    const quantity = positiveInt(body.quantity);
    const eventDate = clean(body.eventDate, 80);
    const eventType = clean(body.eventType, 120);
    const customerName = clean(body.customerName, 120);
    const phone = clean(body.phone, 40);
    const notes = clean(body.notes, 2000);

    if (!accessorySlug || !accessoryName || !eventDate || !eventType || !customerName || !isPhone(phone)) {
      return Response.json(
        { ok: false, error: "Merci de compléter la date, le type d’événement et vos coordonnées." },
        { status: 400 },
      );
    }

    await ensureRequestTables();
    await db.insert(rentalRequests).values({
      accessorySlug,
      accessoryName,
      quantity,
      eventDate,
      eventType,
      customerName,
      phone,
      notes,
    });

    return Response.json({ ok: true, message: "Votre demande de location a été enregistrée." });
  } catch (error) {
    console.error("rentals POST error", error);
    return Response.json(
      { ok: false, error: "La demande n’a pas pu être enregistrée. Merci de réessayer." },
      { status: 500 },
    );
  }
}
