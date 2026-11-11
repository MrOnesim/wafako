import { db } from "@/db";
import { users } from "@/db/schema";

export const runtime = "nodejs";

export async function GET() {
  try {
    const allUsers = await db
      .select({
        id: users.id,
        name: users.name,
        email: users.email,
        phone: users.phone,
        role: users.role,
        createdAt: users.createdAt,
      })
      .from(users)
      .orderBy(users.createdAt);

    return Response.json({ ok: true, users: allUsers });
  } catch (error) {
    console.error("users GET error", error);
    return Response.json({ ok: false, error: "Erreur lors de la récupération." }, { status: 500 });
  }
}
