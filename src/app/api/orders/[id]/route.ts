import { db } from "@/db";
import { orderRequests } from "@/db/schema";
import { eq } from "drizzle-orm";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const orderId = Number(id);

    const order = await db
      .select()
      .from(orderRequests)
      .where(eq(orderRequests.id, orderId))
      .limit(1);

    if (!order[0]) {
      return Response.json({ ok: false, error: "Commande introuvable." }, { status: 404 });
    }

    return Response.json({ ok: true, order: order[0] });
  } catch (error) {
    console.error("order GET error", error);
    return Response.json({ ok: false, error: "Erreur lors de la récupération." }, { status: 500 });
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const orderId = Number(id);
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;

    const updateData: Record<string, unknown> = {};
    if (body.status) updateData.status = String(body.status);
    if (body.totalAmount !== undefined) updateData.totalAmount = String(body.totalAmount);

    const updated = await db
      .update(orderRequests)
      .set(updateData)
      .where(eq(orderRequests.id, orderId))
      .returning();

    if (!updated[0]) {
      return Response.json({ ok: false, error: "Commande introuvable." }, { status: 404 });
    }

    return Response.json({ ok: true, order: updated[0] });
  } catch (error) {
    console.error("order PATCH error", error);
    return Response.json({ ok: false, error: "Erreur lors de la mise à jour." }, { status: 500 });
  }
}

export function getOrderById(orderId: number) {
  return db
    .select()
    .from(orderRequests)
    .where(eq(orderRequests.id, orderId))
    .limit(1);
}
