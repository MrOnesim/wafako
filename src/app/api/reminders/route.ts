import { db } from "@/db";
import { orderRequests } from "@/db/schema";
import { sql } from "drizzle-orm";
import { sendReminderSms } from "@/lib/sms";
import { sendOrderConfirmationEmail } from "@/lib/email";

export const runtime = "nodejs";

type ReminderCandidate = {
  id: number;
  customerName: string;
  phone: string;
  status: string;
  createdAt: Date;
  itemName: string;
};

/**
 * GET /api/reminders
 * Liste les commandes en attente qui méritent une relance (anciennes de plus de J jours).
 * Query param ?days=3 (défaut 3)
 */
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const days = Number(searchParams.get("days")) || 3;

    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    const pending = await db
      .select()
      .from(orderRequests)
      .where(
        sql`${orderRequests.status} = 'pending' AND ${orderRequests.createdAt} <= ${cutoffDate.toISOString()}`,
      )
      .orderBy(orderRequests.createdAt);

    return Response.json({
      ok: true,
      count: pending.length,
      reminders: pending.map((o) => ({
        id: o.id,
        customerName: o.customerName,
        phone: o.phone,
        status: o.status,
        createdAt: o.createdAt,
        itemName: o.itemName,
        daysLate: Math.floor((Date.now() - o.createdAt.getTime()) / (1000 * 60 * 60 * 24)),
      })),
    });
  } catch (error) {
    console.error("reminders GET error", error);
    return Response.json({ ok: false, error: "Erreur lors de la récupération des relances." }, { status: 500 });
  }
}

/**
 * POST /api/reminders
 * Envoie des relances SMS (et email si disponible) pour les commandes en attente anciennes.
 * Body: { days?: number, orderIds?: number[] }
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    const days = body.days ? Number(body.days) : 3;
    const specificOrderIds = body.orderIds ? (body.orderIds as number[]) : null;

    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    let allPending = await db
      .select()
      .from(orderRequests)
      .where(
        sql`${orderRequests.status} = 'pending' AND ${orderRequests.createdAt} <= ${cutoffDate.toISOString()}`,
      )
      .orderBy(orderRequests.createdAt);

    if (specificOrderIds && specificOrderIds.length > 0) {
      allPending = allPending.filter((o) => specificOrderIds.includes(o.id));
    }

    const pending = allPending;

    const results = await Promise.all(
      pending.map(async (order) => {
        const smsResult = await sendReminderSms({
          to: order.phone,
          customerName: order.customerName,
          orderId: order.id,
          daysLate: Math.floor((Date.now() - order.createdAt.getTime()) / (1000 * 60 * 60 * 24)),
        });

        let emailResult: { ok: boolean; error?: string } = { ok: false };
        if (order.customerName.includes("@")) {
          try {
            await sendOrderConfirmationEmail({
              to: order.customerName,
              customerName: order.customerName,
              items: [{ itemName: order.itemName, quantity: order.quantity, priceLabel: order.priceLabel }],
              receptionMode: order.receptionMode,
              deliveryAddress: order.deliveryAddress || undefined,
              orderId: order.id,
            });
            emailResult = { ok: true };
          } catch (emailError) {
            emailResult = { ok: false, error: emailError instanceof Error ? emailError.message : "Erreur email" };
          }
        }

        return {
          orderId: order.id,
          customerName: order.customerName,
          sms: smsResult,
          email: emailResult,
        };
      }),
    );

    const sentCount = results.filter((r) => r.sms.ok || r.email.ok).length;

    return Response.json({
      ok: true,
      message: `${sentCount} relance(s) envoyée(s) sur ${pending.length} commande(s).`,
      results,
    });
  } catch (error) {
    console.error("reminders POST error", error);
    return Response.json({ ok: false, error: "Erreur lors de l'envoi des relances." }, { status: 500 });
  }
}
