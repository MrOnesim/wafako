import { auth } from "@/auth";
import { db } from "@/db";
import { orderRequests } from "@/db/schema";
import { eq } from "drizzle-orm";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return Response.json({ ok: false, error: "Authentification requise." }, { status: 401 });
    }
    if (session.user.role !== "admin") {
      return Response.json({ ok: false, error: "Accès réservé à l’administration." }, { status: 403 });
    }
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
    const session = await auth();
    if (!session?.user) {
      return Response.json({ ok: false, error: "Authentification requise." }, { status: 401 });
    }
    if (session.user.role !== "admin") {
      return Response.json({ ok: false, error: "Accès réservé à l’administration." }, { status: 403 });
    }
    const { id } = await params;
    const orderId = Number(id);
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;

    const updateData: Record<string, unknown> = {};
    const allowedStatuses = ["pending", "confirmed", "preparing", "delivered", "cancelled"];
    const allowedPaymentStatuses = [
      "awaiting_verification",
      "verified",
      "rejected",
      "awaiting",
      "approved",
      "cancelled",
    ];
    if (body.status !== undefined) {
      if (typeof body.status !== "string" || !allowedStatuses.includes(body.status)) {
        return Response.json({ ok: false, error: "Statut de commande invalide." }, { status: 400 });
      }
      updateData.status = body.status;
    }
    if (body.paymentStatus !== undefined) {
      if (typeof body.paymentStatus !== "string" || !allowedPaymentStatuses.includes(body.paymentStatus)) {
        return Response.json({ ok: false, error: "Statut de paiement invalide." }, { status: 400 });
      }
      updateData.paymentStatus = body.paymentStatus;
    }
    if (body.totalAmount !== undefined) updateData.totalAmount = String(body.totalAmount);

    if (Object.keys(updateData).length === 0) {
      return Response.json({ ok: false, error: "Aucune modification valide." }, { status: 400 });
    }

    const [existingOrder] = await db
      .select({ paymentRef: orderRequests.paymentRef })
      .from(orderRequests)
      .where(eq(orderRequests.id, orderId))
      .limit(1);
    if (!existingOrder) {
      return Response.json({ ok: false, error: "Commande introuvable." }, { status: 404 });
    }

    const updated = body.paymentStatus && existingOrder.paymentRef
      ? await db
        .update(orderRequests)
        .set(updateData)
        .where(eq(orderRequests.paymentRef, existingOrder.paymentRef))
        .returning()
      : await db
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
