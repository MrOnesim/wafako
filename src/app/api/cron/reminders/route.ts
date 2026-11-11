/**
 * Route cron : relances par email programmées.
 *
 * Cette route est appelée par un service cron externe (Vercel Cron, GitHub Actions, etc.)
 * à intervalles réguliers (par exemple tous les jours à 8h).
 *
 * Protection : header `Authorization: Bearer <CRON_SECRET>`.
 *
 * Variables d'environnement :
 *  - CRON_SECRET : jeton secret pour sécuriser l'appel cron
 *  - REMINDER_DAYS_AFTER : nombre de jours après lesquels relancer (défaut 3)
 */

import { db } from "@/db";
import { orderRequests } from "@/db/schema";
import { sql } from "drizzle-orm";
import { sendOrderConfirmationEmail } from "@/lib/email";

export const runtime = "nodejs";

export async function GET(request: Request) {
  // Vérification du secret cron
  const authHeader = request.headers.get("authorization");
  const cronSecret = process.env.CRON_SECRET;

  if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
    return new Response("Non autorisé", { status: 401 });
  }

  try {
    const daysAfter = Number(process.env.REMINDER_DAYS_AFTER || 3);

    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysAfter);

    // Récupérer les commandes en attente anciennes qui n'ont pas encore été relancées
    const pending = await db
      .select()
      .from(orderRequests)
      .where(
        sql`${orderRequests.status} = 'pending' AND ${orderRequests.createdAt} <= ${cutoffDate.toISOString()}`,
      )
      .orderBy(orderRequests.createdAt);

    const results = await Promise.all(
      pending.map(async (order) => {
        const daysLate = Math.floor(
          (Date.now() - order.createdAt.getTime()) / (1000 * 60 * 60 * 24),
        );

        let emailResult: { ok: boolean; error?: string } = { ok: false };

        if (order.customerName.includes("@")) {
          try {
            await sendOrderConfirmationEmail({
              to: order.customerName,
              customerName: order.customerName,
              items: [
                {
                  itemName: order.itemName,
                  quantity: order.quantity,
                  priceLabel: order.priceLabel,
                },
              ],
              receptionMode: order.receptionMode,
              deliveryAddress: order.deliveryAddress || undefined,
              orderId: order.id,
            });
            emailResult = { ok: true };
          } catch (emailError) {
            emailResult = {
              ok: false,
              error: emailError instanceof Error ? emailError.message : "Erreur email",
            };
          }
        }

        return {
          orderId: order.id,
          customerName: order.customerName,
          email: emailResult,
          daysLate,
        };
      }),
    );

    const sentCount = results.filter((r) => r.email.ok).length;

    return Response.json({
      ok: true,
      message: `${sentCount} relance(s) email envoyée(s) sur ${pending.length} commande(s) en attente de plus de ${daysAfter} jour(s).`,
      results,
    });
  } catch (error) {
    console.error("cron reminders error", error);
    return Response.json(
      { ok: false, error: "Erreur lors de l'exécution du cron de relances." },
      { status: 500 },
    );
  }
}
