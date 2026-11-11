import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { ensureRequestTables } from "@/db/ensure";
import { testimonials } from "@/db/schema";
import { clean, positiveInt } from "@/lib/validation";

export const runtime = "nodejs";

const seedTestimonials = [
  {
    name: "Grâce M.",
    neighborhood: "Fidjrossè, Cotonou",
    eventType: "Anniversaire",
    rating: 5,
    message:
      "Le Coffret Héritage a fait sensation à l’anniversaire de ma mère. Les calebasses, la présentation, les saveurs… tout le monde voulait savoir d’où ça venait.",
  },
  {
    name: "Rodrigue A.",
    neighborhood: "Akpakpa, Cotonou",
    eventType: "Baptême",
    rating: 5,
    message:
      "WA FÀ-KÒ a géré le coin dégustation pour le baptême de notre fils. Service sérieux, boissons servies fraîches, invités conquis du début à la fin.",
  },
  {
    name: "Aïcha B.",
    neighborhood: "Haie Vive, Cotonou",
    eventType: "Buffet familial",
    rating: 4,
    message:
      "Commande sur WhatsApp très simple et livraison rapide. Le Tchakpalo vivi est devenu la boisson préférée de toute la famille.",
  },
];

async function seedIfEmpty() {
  const existing = await db.select({ id: testimonials.id }).from(testimonials).limit(1);
  if (existing.length === 0) {
    await db.insert(testimonials).values(seedTestimonials.map((item) => ({ ...item, approved: true })));
  }
}

export async function GET() {
  try {
    await ensureRequestTables();
    await seedIfEmpty();
    const rows = await db
      .select()
      .from(testimonials)
      .where(eq(testimonials.approved, true))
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
