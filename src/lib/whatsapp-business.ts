/**
 * Service WhatsApp Business API (Meta Graph API).
 *
 * Permet d'envoyer des messages WhatsApp programmatiques via la plateforme WhatsApp Business.
 *
 * Variables d'environnement requises :
 *  - WHATSAPP_BUSINESS_TOKEN : jeton d'accès système (System Access Token) de l'application WhatsApp Business
 *  - WHATSAPP_PHONE_NUMBER_ID : ID du numéro de téléphone WhatsApp Business
 *  - WHATSAPP_VERIFY_TOKEN : jeton de vérification du webhook (pour recevoir les messages entrants)
 *
 * Documentation : https://developers.facebook.com/docs/whatsapp/cloud-api
 */

export type WhatsAppBusinessResult = {
  ok: boolean;
  provider: "whatsapp-business";
  messageId?: string;
  error?: string;
};

function normalizePhone(phone: string): string {
  let cleaned = phone.replace(/\s+/g, "").replace(/-/g, "");
  if (cleaned.startsWith("0")) cleaned = "+229" + cleaned.slice(1);
  if (!cleaned.startsWith("+")) cleaned = "+" + cleaned;
  return cleaned;
}

export async function sendWhatsAppBusinessMessage({
  to,
  message,
}: {
  to: string;
  message: string;
}): Promise<WhatsAppBusinessResult> {
  const recipient = normalizePhone(to);
  const token = process.env.WHATSAPP_BUSINESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;

  if (!token || !phoneNumberId) {
    // Mode simulation en développement : on logue sans envoyer
    console.log("[WHATSAPP BUSINESS SIMULATION]", {
      to: recipient,
      message,
      sentAt: new Date().toISOString(),
    });
    return { ok: true, provider: "whatsapp-business", messageId: "sim-" + Date.now() };
  }

  try {
    const response = await fetch(
      `https://graph.facebook.com/v18.0/${phoneNumberId}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to: recipient.replace("+", ""),
          type: "text",
          text: {
            body: message,
          },
        }),
      },
    );

    const data = (await response.json()) as Record<string, unknown>;

    if (response.ok && data.messages) {
      const messageId = Array.isArray(data.messages)
        ? String((data.messages[0] as Record<string, unknown>).id)
        : undefined;
      return { ok: true, provider: "whatsapp-business", messageId };
    }

    return {
      ok: false,
      provider: "whatsapp-business",
      error: data.error
        ? `WhatsApp Business API error: ${(data.error as Record<string, unknown>).message}`
        : `HTTP ${response.status}`,
    };
  } catch (error) {
    return {
      ok: false,
      provider: "whatsapp-business",
      error: error instanceof Error ? error.message : "Erreur inconnue",
    };
  }
}

export async function sendOrderWhatsAppBusiness({
  to,
  customerName,
  orderId,
  items,
  receptionMode,
  phoneNumber,
}: {
  to: string;
  customerName: string;
  orderId: number;
  items: Array<{ itemName: string; quantity: number }>;
  receptionMode: string;
  phoneNumber?: string;
}) {
  const itemsText = items.map((i) => `- ${i.itemName} × ${i.quantity}`).join("\n");
  const message = `Bonjour ${customerName},\n\nVotre commande #${orderId} est enregistrée chez WA FÀ-KÒ :\n${itemsText}\n\nMode : ${receptionMode === "livraison" ? "Livraison" : "Retrait sur rendez-vous"}\nNous vous confirmons les disponibilités et tarifs rapidement.\n\nMerci de votre confiance !\n\nWA FÀ-KÒ — Cotonou, Bénin`;

  return sendWhatsAppBusinessMessage({ to, message });
}

export async function sendReminderWhatsAppBusiness({
  to,
  customerName,
  orderId,
  daysLate,
}: {
  to: string;
  customerName: string;
  orderId: number;
  daysLate: number;
}) {
  const message = `Bonjour ${customerName},\n\nVotre commande #${orderId} chez WA FÀ-KÒ est en attente depuis ${daysLate} jour(s).\n\nMerci de nous confirmer si vous souhaitez maintenir votre commande.\n\nRépondez directement à ce message ou contactez-nous sur WhatsApp.\n\nWA FÀ-KÒ — Cotonou, Bénin`;

  return sendWhatsAppBusinessMessage({ to, message });
}

export function buildWhatsAppBusinessWebhookVerifyToken() {
  return process.env.WHATSAPP_VERIFY_TOKEN || "wafako-verify-token";
}
