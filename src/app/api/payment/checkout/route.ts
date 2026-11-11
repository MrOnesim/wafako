import Stripe from "stripe";

export const runtime = "nodejs";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_placeholder");

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    const items = body.items as Array<{ itemName: string; quantity: number; priceLabel: string }> | undefined;
    const customerEmail = String(body.customerEmail || "");
    const customerName = String(body.customerName || "");

    if (!items || items.length === 0) {
      return Response.json({ ok: false, error: "Panier vide." }, { status: 400 });
    }

    // Note : les prix réels sont "sur confirmation". Pour cette première version,
    // le paiement Stripe est préparé avec un montant symbolique à adapter selon
    // le devis confirmé par WA FÀ-KÒ.
    const lineItems = items.map((item) => ({
      price_data: {
        currency: "xof",
        product_data: {
          name: item.itemName,
          description: `Quantité : ${item.quantity} — ${item.priceLabel}`,
        },
        unit_amount: 0, // Montant à confirmer par WA FÀ-KÒ (devis personnalisé)
      },
      quantity: item.quantity,
    }));

    const session = await stripe.checkout.sessions.create({
      line_items: lineItems,
      mode: "payment",
      customer_email: customerEmail || undefined,
      metadata: {
        customerName,
        items: JSON.stringify(items),
      },
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/paiement/succes?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/panier`,
    });

    return Response.json({ ok: true, url: session.url });
  } catch (error) {
    console.error("stripe checkout error", error);
    return Response.json(
      { ok: false, error: "Impossible de créer la session de paiement." },
      { status: 500 },
    );
  }
}
