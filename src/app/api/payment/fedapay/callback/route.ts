import { db } from "@/db";
import { orderRequests } from "@/db/schema";
import { getFedapayTransaction } from "@/lib/fedapay";
import { eq } from "drizzle-orm";

export const runtime = "nodejs";

function redirectTo(path: string, request: Request) {
  return Response.redirect(new URL(path, request.url), 307);
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const id = url.searchParams.get("id");

  // Le statut de l'URL est lu mais jamais utilisé comme preuve de paiement.
  void url.searchParams.get("status");

  if (!id) {
    return redirectTo("/panier?payment=error", request);
  }

  try {
    const transaction = await getFedapayTransaction(id);
    const status = transaction.status.toLowerCase();
    const approved = status === "approved";

    await db
      .update(orderRequests)
      .set({
        paymentStatus: approved ? "approved" : "cancelled",
        status: approved ? "confirmed" : "cancelled",
      })
      .where(eq(orderRequests.paymentRef, id));

    if (status === "canceled" || status === "cancelled") {
      return redirectTo(`/panier?payment=cancelled&id=${encodeURIComponent(id)}`, request);
    }

    if (status !== "approved" && status !== "pending") {
      return redirectTo("/panier?payment=error", request);
    }

    return redirectTo(
      `/paiement/succes?fedapay=${encodeURIComponent(status)}&id=${encodeURIComponent(id)}`,
      request,
    );
  } catch (error) {
    console.error(
      "fedapay callback error",
      error instanceof Error ? error.message : "Erreur inconnue",
    );
    return redirectTo("/panier?payment=error", request);
  }
}
