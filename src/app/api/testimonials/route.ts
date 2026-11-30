import { and, desc, eq, inArray, notInArray } from "drizzle-orm";
import { db } from "@/db";
import { ensureRequestTables } from "@/db/ensure";
import { testimonials } from "@/db/schema";
import { clean, positiveInt } from "@/lib/validation";

export const runtime = "nodejs";

// Avis de démonstration insérés lors des versions précédentes : ils ne correspondent à aucune commande réelle.
const legacySeedMessages = [
  "Le Coffret Héritage a fait sensation à l’anniversaire de ma mère. Les calebasses, la présentation, les saveurs… tout le monde voulait savoir d’où ça venait.",
  "WA FÀ-KÒ a géré le coin dégustation pour le baptême de notre fils. Service sérieux, boissons servies fraîches, invités conquis du début à la fin.",
  "Commande sur WhatsApp très simple et livraison rapide. Le Tchakpalo vivi est devenu la boisson préférée de toute la famille.",
];

async function purgeLegacySeedTestimonials() {
  await db.delete(testimonials).where(inArray(testimonials.message, legacySeedMessages));
}

export async function GET() {
  try {
    await ensureRequestTables();
    try {
      await purgeLegacySeedTestimonials();
    } catch (error) {
      console.warn("legacy testimonial cleanup skipped", error);
    }
    const rows = await db
      .select()
      .from(testimonials)
      .where(and(eq(testimonials.approved, true), notInArray(testimonials.message, legacySeedMessages)))
      .orderBy(desc(testimonials.createdAt))
      .limit(24);
    return Response.json({ ok: true, testimonials: rows });
  } catch (error) {
    console.error("testimonials GET error", error);
    return Response.json({ ok: false, error: "Les avis n’ont pas pu être chargés." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    const name = clean(body.name, 80);
    const neighborhood = clean(body.neighborhood, 120) || "Cotonou";
    const eventType = clean(body.eventType, 80) || "Dégustation";
    const rating = Math.min(5, Math.max(1, positiveInt(body.rating, 5)));
    const message = clean(body.message, 800);

    if (!name || message.length < 12) {
      return Response.json(
        { ok: false, error: "Merci d’indiquer votre nom et un avis d’au moins 12 caractères." },
        { status: 400 },
      );
    }

    await ensureRequestTables();
    await db.insert(testimonials).values({ name, neighborhood, eventType, rating, message, approved: true });

    return Response.json({ ok: true, message: "Merci ! Votre avis a bien été publié." });
  } catch (error) {
    console.error("testimonials POST error", error);
    return Response.json(
      { ok: false, error: "Votre avis n’a pas pu être enregistré. Merci de réessayer." },
      { status: 500 },
    );
  }
}
