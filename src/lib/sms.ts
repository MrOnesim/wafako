/**
 * Service d'envoi SMS pour WA FÀ-KÒ.
 *
 * Prend en charge :
 *  - Twilio (variables TWILIO_*)
 *  - Passerelle HTTP générique (SMS_API_URL, SMS_API_KEY, SMS_FROM)
 *  - Mode simulation (aucune variable configurée : les SMS sont loggés en console)
 *
 * Au Bénin, les numéros sont au format +229 XX XX XX XX.
 */

export type SmsResult = {
  ok: boolean;
  provider: string;
  messageId?: string;
  error?: string;
};

function normalizePhone(phone: string): string {
  let cleaned = phone.replace(/\s+/g, "").replace(/-/g, "");
  if (cleaned.startsWith("0")) cleaned = "+229" + cleaned.slice(1);
  if (!cleaned.startsWith("+")) cleaned = "+" + cleaned;
  return cleaned;
}

export async function sendSms({
  to,
  message,
}: {
  to: string;
  message: string;
}): Promise<SmsResult> {
  const recipient = normalizePhone(to);

  // 1. Twilio
  if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_FROM) {
    try {
      const response = await fetch(
        `https://api.twilio.com/2010-04-01/Accounts/${process.env.TWILIO_ACCOUNT_SID}/Messages.json`,
        {
          method: "POST",
          headers: {
            Authorization: `Basic ${Buffer.from(
              `${process.env.TWILIO_ACCOUNT_SID}:${process.env.TWILIO_AUTH_TOKEN}`,
            ).toString("base64")}`,
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: new URLSearchParams({
            From: process.env.TWILIO_FROM,
            To: recipient,
            Body: message,
          }),
        },
      );

      const data = (await response.json()) as Record<string, unknown>;
      if (response.ok) {
        return { ok: true, provider: "twilio", messageId: String(data.sid) };
      }
      return { ok: false, provider: "twilio", error: String(data.message || "Erreur Twilio") };
    } catch (error) {
      return { ok: false, provider: "twilio", error: error instanceof Error ? error.message : "Erreur inconnue" };
    }
  }

  // 2. Passerelle HTTP générique
  if (process.env.SMS_API_URL && process.env.SMS_API_KEY) {
    try {
      const response = await fetch(process.env.SMS_API_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.SMS_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          to: recipient,
          message,
          from: process.env.SMS_FROM || "WAFAKO",
        }),
      });

      if (response.ok) {
        return { ok: true, provider: "generic" };
      }
      return { ok: false, provider: "generic", error: `HTTP ${response.status}` };
    } catch (error) {
      return { ok: false, provider: "generic", error: error instanceof Error ? error.message : "Erreur inconnue" };
    }
  }

  // 3. Mode simulation (développement)
  console.log("[SMS SIMULATION]", {
    to: recipient,
    message,
    sentAt: new Date().toISOString(),
  });
  return { ok: true, provider: "simulation", messageId: "sim-" + Date.now() };
}

export async function sendOrderSms({
  to,
  customerName,
  orderId,
  items,
  receptionMode,
}: {
  to: string;
  customerName: string;
  orderId: number;
  items: Array<{ itemName: string; quantity: number }>;
  receptionMode: string;
}) {
  const itemsText = items.map((i) => `- ${i.itemName} × ${i.quantity}`).join("\n");
  const message = `Bonjour ${customerName}, votre commande #${orderId} est enregistrée chez WA FÀ-KÒ :\n${itemsText}\nMode : ${receptionMode === "livraison" ? "Livraison" : "Retrait"}\nNous vous confirmons les disponibilités et tarifs rapidement. Merci !`;

  return sendSms({ to, message });
}

export async function sendReminderSms({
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
  const message = `Bonjour ${customerName}, votre commande #${orderId} chez WA FÀ-KÒ est en attente depuis ${daysLate} jour(s). Merci de nous confirmer si vous souhaitez maintenir votre commande. Répondez directement à ce SMS ou contactez-nous sur WhatsApp +229 01 44 68 97 23.`;

  return sendSms({ to, message });
}
