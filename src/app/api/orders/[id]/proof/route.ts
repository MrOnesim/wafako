import { auth } from "@/auth";
import { db } from "@/db";
import { ensureRequestTables } from "@/db/ensure";
import { orderPaymentProofs, orderRequests } from "@/db/schema";
import { eq } from "drizzle-orm";

export const runtime = "nodejs";

const imageExtensions: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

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
    if (!Number.isSafeInteger(orderId) || orderId < 1) {
      return Response.json({ ok: false, error: "Commande introuvable." }, { status: 404 });
    }

    await ensureRequestTables();
    const [order] = await db
      .select({ paymentRef: orderRequests.paymentRef })
      .from(orderRequests)
      .where(eq(orderRequests.id, orderId))
      .limit(1);
    if (!order?.paymentRef) {
      return Response.json({ ok: false, error: "Preuve de paiement introuvable." }, { status: 404 });
    }

    const [proof] = await db
      .select()
      .from(orderPaymentProofs)
      .where(eq(orderPaymentProofs.paymentRef, order.paymentRef))
      .limit(1);
    if (!proof || !imageExtensions[proof.contentType]) {
      return Response.json({ ok: false, error: "Preuve de paiement introuvable." }, { status: 404 });
    }

    return new Response(Buffer.from(proof.data, "base64"), {
      headers: {
        "Content-Type": proof.contentType,
        "Content-Disposition": `inline; filename="payment-proof.${imageExtensions[proof.contentType]}"`,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("order proof GET error", error);
    return Response.json({ ok: false, error: "Erreur lors de la récupération de la preuve." }, { status: 500 });
  }
}
