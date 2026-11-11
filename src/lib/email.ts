import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "localhost",
  port: Number(process.env.SMTP_PORT || 587),
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export type EmailOrderItem = {
  itemName: string;
  quantity: number;
  priceLabel: string;
};

export async function sendOrderConfirmationEmail({
  to,
  customerName,
  items,
  receptionMode,
  deliveryAddress,
  orderId,
  totalAmount,
}: {
  to: string;
  customerName: string;
  items: EmailOrderItem[];
  receptionMode: string;
  deliveryAddress?: string;
  orderId: number;
  totalAmount?: string;
}) {
  const itemsHtml = items
    .map(
      (item) => `
      <tr>
        <td style="padding: 8px; border-bottom: 1px solid #e8dcc9;">${item.itemName}</td>
        <td style="padding: 8px; border-bottom: 1px solid #e8dcc9; text-align: center;">${item.quantity}</td>
        <td style="padding: 8px; border-bottom: 1px solid #e8dcc9; text-align: right;">${item.priceLabel}</td>
      </tr>
    `,
    )
    .join("");

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Confirmation de commande - WA FÀ-KÒ</title>
    </head>
    <body style="font-family: 'Manrope', sans-serif; background: #0a0705; color: #f2d6b0; margin: 0; padding: 20px;">
      <div style="max-width: 600px; margin: 0 auto; background: #16100d; border: 1px solid #d99a45; border-radius: 24px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #d99a45, #b96f1e); padding: 30px; text-align: center;">
          <h1 style="color: #0a0705; margin: 0; font-family: 'Fraunces', serif; font-size: 28px;">WA FÀ-KÒ</h1>
          <p style="color: #0a0705; margin: 5px 0 0; font-size: 14px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase;">Confirmation de commande</p>
        </div>
        <div style="padding: 30px;">
          <p style="font-size: 16px; margin-bottom: 20px;">Bonjour <strong>${customerName}</strong>,</p>
          <p style="font-size: 14px; line-height: 1.6; margin-bottom: 20px;">
            Votre commande a bien été enregistrée chez WA FÀ-KÒ. Nous allons traiter votre demande et vous recontacter rapidement pour confirmer les disponibilités et les modalités.
          </p>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <thead>
              <tr style="border-bottom: 2px solid #d99a45;">
                <th style="padding: 10px; text-align: left; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; color: #d99a45;">Article</th>
                <th style="padding: 10px; text-align: center; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; color: #d99a45;">Qté</th>
                <th style="padding: 10px; text-align: right; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; color: #d99a45;">Prix</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>
          <div style="background: #1a0f08; padding: 20px; border-radius: 16px; border: 1px solid #d99a45; margin-bottom: 24px;">
            <p style="margin: 0; font-size: 14px;"><strong>Mode de réception :</strong> ${receptionMode === "livraison" ? "Livraison" : "Retrait sur rendez-vous"}</p>
            ${deliveryAddress ? `<p style="margin: 5px 0 0; font-size: 14px;"><strong>Adresse :</strong> ${deliveryAddress}</p>` : ""}
            <p style="margin: 10px 0 0; font-size: 14px;"><strong>Numéro de commande :</strong> #${orderId}</p>
            ${totalAmount ? `<p style="margin: 5px 0 0; font-size: 14px;"><strong>Montant :</strong> ${totalAmount} FCFA</p>` : ""}
          </div>
          <p style="font-size: 14px; line-height: 1.6; margin-bottom: 20px;">
            Pour toute question, écrivez-nous sur <strong>WhatsApp : +229 01 44 68 97 23</strong> ou répondez à cet e-mail.
          </p>
          <div style="text-align: center;">
            <a href="https://wa.me/2290144689723" style="display: inline-block; background: linear-gradient(135deg, #d99a45, #b96f1e); color: #0a0705; padding: 14px 28px; border-radius: 50px; text-decoration: none; font-weight: 800; font-size: 14px;">Discuter sur WhatsApp</a>
          </div>
        </div>
        <div style="padding: 20px; text-align: center; border-top: 1px solid #d99a45; color: #8a6d3b; font-size: 12px;">
          WA FÀ-KÒ — Cotonou, Bénin • La tradition dans chaque dégustation
        </div>
      </div>
    </body>
    </html>
  `;

  await transporter.sendMail({
    from: `WA FÀ-KÒ <${process.env.SMTP_FROM || process.env.SMTP_USER || "noreply@example.com"}>`,
    to,
    subject: `Confirmation de votre commande #${orderId} — WA FÀ-KÒ`,
    html,
  });
}

export async function sendAdminOrderNotification({
  to,
  customerName,
  items,
  receptionMode,
  deliveryAddress,
  orderId,
  phone,
  notes,
}: {
  to: string;
  customerName: string;
  items: EmailOrderItem[];
  receptionMode: string;
  deliveryAddress?: string;
  orderId: number;
  phone: string;
  notes?: string;
}) {
  const itemsHtml = items
    .map(
      (item) => `
      <tr>
        <td style="padding: 8px; border-bottom: 1px solid #e8dcc9;">${item.itemName}</td>
        <td style="padding: 8px; border-bottom: 1px solid #e8dcc9; text-align: center;">${item.quantity}</td>
        <td style="padding: 8px; border-bottom: 1px solid #e8dcc9; text-align: right;">${item.priceLabel}</td>
      </tr>
    `,
    )
    .join("");

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Nouvelle commande - WA FÀ-KÒ</title>
    </head>
    <body style="font-family: 'Manrope', sans-serif; background: #0a0705; color: #f2d6b0; margin: 0; padding: 20px;">
      <div style="max-width: 600px; margin: 0 auto; background: #16100d; border: 1px solid #d99a45; border-radius: 24px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #d99a45, #b96f1e); padding: 30px; text-align: center;">
          <h1 style="color: #0a0705; margin: 0; font-family: 'Fraunces', serif; font-size: 28px;">WA FÀ-KÒ</h1>
          <p style="color: #0a0705; margin: 5px 0 0; font-size: 14px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase;">Nouvelle commande à traiter</p>
        </div>
        <div style="padding: 30px;">
          <p style="font-size: 16px; margin-bottom: 20px;">Une nouvelle commande a été passée sur le site.</p>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <thead>
              <tr style="border-bottom: 2px solid #d99a45;">
                <th style="padding: 10px; text-align: left; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; color: #d99a45;">Article</th>
                <th style="padding: 10px; text-align: center; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; color: #d99a45;">Qté</th>
                <th style="padding: 10px; text-align: right; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; color: #d99a45;">Prix</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>
          <div style="background: #1a0f08; padding: 20px; border-radius: 16px; border: 1px solid #d99a45; margin-bottom: 24px;">
            <p style="margin: 0; font-size: 14px;"><strong>Client :</strong> ${customerName}</p>
            <p style="margin: 5px 0 0; font-size: 14px;"><strong>Téléphone :</strong> ${phone}</p>
            <p style="margin: 5px 0 0; font-size: 14px;"><strong>Mode de réception :</strong> ${receptionMode === "livraison" ? "Livraison" : "Retrait sur rendez-vous"}</p>
            ${deliveryAddress ? `<p style="margin: 5px 0 0; font-size: 14px;"><strong>Adresse :</strong> ${deliveryAddress}</p>` : ""}
            ${notes ? `<p style="margin: 10px 0 0; font-size: 14px;"><strong>Précisions :</strong> ${notes}</p>` : ""}
            <p style="margin: 10px 0 0; font-size: 14px;"><strong>Numéro de commande :</strong> #${orderId}</p>
          </div>
          <div style="text-align: center;">
            <a href="https://wa.me/2290144689723?text=Bonjour%20${encodeURIComponent(customerName)}%2C%20nous%20traitons%20votre%20commande%20%23${orderId}.%20Merci." style="display: inline-block; background: linear-gradient(135deg, #d99a45, #b96f1e); color: #0a0705; padding: 14px 28px; border-radius: 50px; text-decoration: none; font-weight: 800; font-size: 14px;">Répondre au client sur WhatsApp</a>
          </div>
        </div>
        <div style="padding: 20px; text-align: center; border-top: 1px solid #d99a45; color: #8a6d3b; font-size: 12px;">
          WA FÀ-KÒ — Cotonou, Bénin • Administration
        </div>
      </div>
    </body>
    </html>
  `;

  await transporter.sendMail({
    from: `WA FÀ-KÒ <${process.env.SMTP_FROM || process.env.SMTP_USER || "noreply@example.com"}>`,
    to,
    subject: `Nouvelle commande #${orderId} à traiter — WA FÀ-KÒ`,
    html,
  });
}
