import { db } from "@/db";
import { orderRequests } from "@/db/schema";
import { eq } from "drizzle-orm";
import { generateInvoicePDF } from "@/lib/invoice";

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
      return new Response("Commande introuvable.", { status: 404 });
    }

    const o = order[0];
    const items = [
      {
        itemName: o.itemName,
        quantity: o.quantity,
        priceLabel: o.priceLabel,
      },
    ];

    const invoice = {
      id: o.id,
      customerName: o.customerName,
      customerEmail: o.customerName.includes("@") ? o.customerName : undefined,
      phone: o.phone,
      items,
      receptionMode: o.receptionMode,
      deliveryAddress: o.deliveryAddress || undefined,
      status: o.status,
      createdAt: o.createdAt,
      totalAmount: o.totalAmount || undefined,
    };

    const pdfBuffer = generateInvoicePDF(invoice);

    return new Response(Uint8Array.from(pdfBuffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="facture-WA-FAKO-${o.id}.pdf"`,
      },
    });
  } catch (error) {
    console.error("invoice GET error", error);
    return new Response("Erreur lors de la génération de la facture.", { status: 500 });
  }
}
