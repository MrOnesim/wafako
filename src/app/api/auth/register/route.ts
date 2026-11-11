import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcrypt";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const phone = String(body.phone || "").trim();
    const password = String(body.password || "");

    if (!name || !email || !password) {
      return Response.json(
        { ok: false, error: "Merci de renseigner votre nom, e-mail et mot de passe." },
        { status: 400 },
      );
    }

    if (password.length < 6) {
      return Response.json(
        { ok: false, error: "Le mot de passe doit contenir au moins 6 caractères." },
        { status: 400 },
      );
    }

    const existing = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (existing.length > 0) {
      return Response.json(
        { ok: false, error: "Un compte existe déjà avec cet e-mail." },
        { status: 409 },
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);

    await db.insert(users).values({
      name,
      email,
      phone: phone || null,
      passwordHash,
      role: "customer",
    });

    return Response.json({ ok: true, message: "Compte créé avec succès." });
  } catch (error) {
    console.error("register error", error);
    return Response.json(
      { ok: false, error: "Le compte n’a pas pu être créé. Merci de réessayer." },
      { status: 500 },
    );
  }
}
