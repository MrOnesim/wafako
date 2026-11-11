import { db } from "@/db";
import { orderRequests } from "@/db/schema";
import { desc } from "drizzle-orm";

export const runtime = "nodejs";

export async function GET() {
  try {
    const orders = await db
      .select()
      .from(orderRequests)
      .orderBy(desc(orderRequests.createdAt));

    const headers = [
      "ID",
      "Date",
      "Client",
      "Email",
      "Téléphone",
      "Article",
      "Type",
      "Quantité",
      "Prix affiché",
      "Mode de réception",
      "Adresse de livraison",
      "Statut",
      "Montant total",
      "Notes",
      "ID utilisateur",
    ];

    const rows = orders.map((o) => [
      o.id,
      o.createdAt.toISOString(),
      o.customerName,
      o.customerName.includes("@") ? o.customerName : "",
      o.phone,
      o.itemName,
      o.itemType,
      o.quantity,
      o.priceLabel,
      o.receptionMode,
      o.deliveryAddress,
      o.status,
      o.totalAmount || "",
      (o.notes || "").replace(/"/g, '""'),
      o.userId || "",
    ]);

    const csv = [
      headers.join(","),
      ...rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")),
    ].join("\n");

    return new Response(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="commandes-WA-FAKO-${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    });
  } catch (error) {
    console.error("export orders error", error);
    return new Response("Erreur lors de l'export.", { status: 500 });
  }
}
