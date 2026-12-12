import { jsPDF } from "jspdf";

export function downloadComplaintPdf({ letter, productInfo }) {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const marginLeft = 18;
  const maxWidth = 174;
  let y = 20;

  const ensureSpace = (needed = 10) => {
    if (y + needed > 275) {
      doc.addPage();
      y = 20;
    }
  };

  doc.setFillColor(11, 31, 58);
  doc.rect(0, 0, 210, 14, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("ConsumerGuard AI — Formal Consumer Complaint Letter", marginLeft, 9);

  doc.setTextColor(30, 41, 59);
  y = 24;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.text(`Date: ${new Date().toLocaleDateString("en-IN")}`, marginLeft, y);
  y += 6;

  if (productInfo?.brand_or_seller || productInfo?.order_or_invoice_id) {
    const meta = [
      productInfo.brand_or_seller ? `Recipient / Brand: ${productInfo.brand_or_seller}` : null,
      productInfo.order_or_invoice_id ? `Reference / Invoice: ${productInfo.order_or_invoice_id}` : null,
    ]
      .filter(Boolean)
      .join("   |   ");
    const metaLines = doc.splitTextToSize(meta, maxWidth);
    doc.text(metaLines, marginLeft, y);
    y += metaLines.length * 5 + 3;
  }

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  const subjectLines = doc.splitTextToSize(`Subject: ${letter.subject}`, maxWidth);
  ensureSpace(subjectLines.length * 6);
  doc.text(subjectLines, marginLeft, y);
  y += subjectLines.length * 5.5 + 4;

  doc.setDrawColor(203, 213, 225);
  doc.line(marginLeft, y, marginLeft + maxWidth, y);
  y += 7;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);

  const fullBlocks = [letter.salutation, "", letter.body, "", letter.closing];
  for (const block of fullBlocks) {
    if (!block) {
      y += 4;
      continue;
    }
    const paragraphs = block.split("\n");
    for (const para of paragraphs) {
      if (!para.trim()) {
        y += 4;
        continue;
      }
      const lines = doc.splitTextToSize(para, maxWidth);
      ensureSpace(lines.length * 5.5 + 3);
      doc.text(lines, marginLeft, y);
      y += lines.length * 5.2 + 2.5;
    }
  }

  ensureSpace(16);
  y += 6;
  doc.setDrawColor(226, 232, 240);
  doc.line(marginLeft, y, marginLeft + maxWidth, y);
  y += 5;
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  const disclaimer = doc.splitTextToSize(
    "Generated with ConsumerGuard AI for informational self-advocacy. Please verify all factual details and attach supporting receipts before sending. Not a substitute for professional legal counsel.",
    maxWidth
  );
  doc.text(disclaimer, marginLeft, y);

  const safeRef = (productInfo?.order_or_invoice_id || "dispute")
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .slice(0, 32);
  doc.save(`ConsumerGuard_Complaint_${safeRef}.pdf`);
}
