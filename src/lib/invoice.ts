import PDFDocument from "pdfkit";

export type InvoiceData = {
  id: number;
  customerName: string;
  customerEmail?: string;
  phone: string;
  items: Array<{
    itemName: string;
    quantity: number;
    priceLabel: string;
  }>;
  receptionMode: string;
  deliveryAddress?: string;
  status: string;
  createdAt: Date;
  totalAmount?: string;
};

export function generateInvoicePDF(invoice: InvoiceData): Buffer {
  const doc = new PDFDocument({ size: "A4", margin: 50 });
  const buffers: Buffer[] = [];
  doc.on("data", (chunk: Buffer) => buffers.push(chunk));

  // En-tête WA FÀ-KÒ
  doc.fillColor("#d99a45").fontSize(30).font("Helvetica-Bold").text("WA FÀ-KÒ", 50, 40);
  doc.fillColor("#f2d6b0").fontSize(10).text("Boissons traditionnelles — Cotonou, Bénin", 50, 80);
  doc.fillColor("#d99a45").fontSize(10).text("FACTURE", 450, 50, { align: "right" });
  doc.fillColor("#f2d6b0").fontSize(10).text(`N° ${invoice.id}`, 450, 65, { align: "right" });

  // Ligne de séparation
  doc.strokeColor("#d99a45").lineWidth(1).moveTo(50, 110).lineTo(550, 110).stroke();

  // Informations client
  doc.fillColor("#f2d6b0").fontSize(12).font("Helvetica-Bold").text("Client", 50, 130);
  doc.fillColor("#f2d6b0").fontSize(10).font("Helvetica").text(invoice.customerName, 50, 145);
  doc.text(invoice.phone, 50, 160);
  if (invoice.customerEmail) doc.text(invoice.customerEmail, 50, 175);

  // Informations commande
  doc.fillColor("#d99a45").fontSize(12).font("Helvetica-Bold").text("Détails de la commande", 50, 205);
  doc.fillColor("#f2d6b0").fontSize(10).font("Helvetica").text(`Mode : ${invoice.receptionMode === "livraison" ? "Livraison" : "Retrait sur rendez-vous"}`, 50, 220);
  if (invoice.deliveryAddress) doc.text(`Adresse : ${invoice.deliveryAddress}`, 50, 235);
  doc.text(`Statut : ${invoice.status}`, 50, 250);
  doc.text(`Date : ${invoice.createdAt.toLocaleDateString("fr-FR")}`, 50, 265);

  // Table des articles
  const tableTop = 300;
  doc.fillColor("#d99a45").fontSize(10).font("Helvetica-Bold").text("Article", 50, tableTop);
  doc.text("Qté", 400, tableTop);
  doc.text("Prix", 500, tableTop, { align: "right" });

  let y = tableTop + 20;
  doc.strokeColor("#d99a45").lineWidth(0.5).moveTo(50, y).lineTo(550, y).stroke();

  for (const item of invoice.items) {
    doc.fillColor("#f2d6b0").fontSize(10).font("Helvetica").text(item.itemName, 50, y);
    doc.text(String(item.quantity), 400, y);
    doc.text(item.priceLabel, 500, y, { align: "right" });
    y += 25;
  }

  // Total
  doc.strokeColor("#d99a45").lineWidth(0.5).moveTo(50, y + 10).lineTo(550, y + 10).stroke();
  doc.fillColor("#d99a45").fontSize(11).font("Helvetica-Bold").text("Total", 400, y + 20);
  doc.text(invoice.totalAmount || "Devis personnalisé", 500, y + 20, { align: "right" });

  // Pied de page
  const pageHeight = doc.page.height;
  doc.fillColor("#8a6d3b").fontSize(8).font("Helvetica").text(
    "WA FÀ-KÒ — Cotonou, Bénin • La tradition dans chaque dégustation • +229 01 44 68 97 23",
    50,
    pageHeight - 50,
    { align: "center" },
  );

  doc.end();

  return Buffer.concat(buffers);
}
