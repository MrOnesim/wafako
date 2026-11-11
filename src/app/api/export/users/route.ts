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

    const headers = ["ID", "Nom", "E-mail", "Téléphone", "Rôle", "Date d'inscription"];

    const rows = allUsers.map((u) => [
      u.id,
      u.name,
      u.email,
      u.phone || "",
      u.role,
      u.createdAt.toISOString(),
    ]);

    const csv = [
      headers.join(","),
      ...rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")),
    ].join("\n");

    return new Response(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="utilisateurs-WA-FAKO-${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    });
  } catch (error) {
    console.error("export users error", error);
    return new Response("Erreur lors de l'export.", { status: 500 });
  }
}
