import { db } from "@/db";
import { ensureRequestTables } from "@/db/ensure";
import { contactMessages } from "@/db/schema";
import { clean, isEmail, isPhone } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    const name = clean(body.name, 120);
    const phone = clean(body.phone, 40);
    const email = clean(body.email, 180);
    const subject = clean(body.subject, 180);
    const message = clean(body.message, 3000);

    if (!name || !isPhone(phone) || !isEmail(email) || !subject || message.length < 10) {
      return Response.json(
        { ok: false, error: "Merci de renseigner tous les champs avec des informations valides." },
        { status: 400 },
      );
    }

    await ensureRequestTables();
    await db.insert(contactMessages).values({ name, phone, email, subject, message });

    return Response.json({ ok: true, message: "Votre message a bien été transmis à WA FÀ-KÒ." });
  } catch (error) {
    console.error("contact POST error", error);
    return Response.json(
      { ok: false, error: "Le message n’a pas pu être enregistré. Merci de réessayer ou d’utiliser WhatsApp." },
      { status: 500 },
    );
  }
}
