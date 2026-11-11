import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  const verifyToken = process.env.WHATSAPP_VERIFY_TOKEN || "wafako-verify-token";

  if (mode === "subscribe" && token === verifyToken) {
    return new Response(challenge, { status: 200 });
  }

  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Structure WhatsApp Business webhook
    const entry = body.entry?.[0];
    const changes = entry?.changes?.[0];
    const value = changes?.value;

    if (!value) {
      return NextResponse.json({ ok: true });
    }

    // Traiter les messages entrants
    const messages = value.messages;
    if (messages && Array.isArray(messages)) {
      for (const message of messages) {
        const from = message.from; // numéro de téléphone du client
        const text = message.text?.body;
        const messageId = message.id;

        console.log("[WhatsApp Business Entrant]", {
          from,
          messageId,
          text,
          receivedAt: new Date().toISOString(),
        });

        // Ici vous pourriez :
        // 1. Enregistrer le message en base de données
        // 2. Déclencher une réponse automatique
        // 3. Notifier l'équipe admin
      }
    }

    // Traiter les statuts de livraison (délivré, lu, etc.)
    const statuses = value.statuses;
    if (statuses && Array.isArray(statuses)) {
      for (const status of statuses) {
        console.log("[WhatsApp Business Statut]", {
          messageId: status.id,
          recipientId: status.recipient_id,
          status: status.status,
          timestamp: status.timestamp,
        });
      }
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("WhatsApp webhook error", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
