import { jsPDF } from 'jspdf';
import { CustomerOrder, OrderLineItem } from '@/types';

const formatInrAscii = (amount: number): string => {
  return `Rs. ${Math.round(amount || 0).toLocaleString('en-IN')}`;
};

const loadImageAsPngDataUrl = (url: string): Promise<string | null> => {
  return new Promise((resolve) => {
    try {
      const img = new window.Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = img.naturalWidth || 128;
          canvas.height = img.naturalHeight || 128;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(null);
            return;
          }
          ctx.drawImage(img, 0, 0);
          resolve(canvas.toDataURL('image/png'));
        } catch {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = url;
    } catch {
      resolve(null);
    }
  });
};

export async function downloadOrderReceiptPdf(order: CustomerOrder): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = 210;
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  const maroon: [number, number, number] = [139, 30, 36];
  const dark: [number, number, number] = [26, 26, 26];
  const muted: [number, number, number] = [95, 90, 85];
  const ivory: [number, number, number] = [250, 247, 242];
  const border: [number, number, number] = [229, 224, 216];

  // Top decorative maroon bar
  doc.setFillColor(...maroon);
  doc.rect(0, 0, pageWidth, 3.5, 'F');

  let y = 14;

  // Attempt to embed brand logo on top left
  const logoDataUrl = await loadImageAsPngDataUrl('/brand_assets/logo.png');
  if (logoDataUrl) {
    try {
      doc.addImage(logoDataUrl, 'PNG', margin, y - 1, 13, 13);
    } catch {
      // gracefully ignore if logo fails to render
    }
  }

  const brandTextX = logoDataUrl ? margin + 16 : margin;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(...dark);
  doc.text('ABHIVYAKTI INDIA', brandTextX, y + 4);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...maroon);
  doc.text('HANDCRAFTED WOMEN ETHNIC & FUSION WEAR • JAIPUR', brandTextX, y + 8.5);

  doc.setFontSize(7.5);
  doc.setTextColor(...muted);
  doc.text('H-1/901, RIICO Industrial Area Sitapura, Jaipur 302022, Rajasthan, India', margin, y + 16);
  doc.text('GSTIN: 08AABCA1234F1Z5  |  Tel: +91-9462593057  |  sanjay.udaiwal@gmail.com', margin, y + 20);

  // Right-aligned Invoice Header Block
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...maroon);
  doc.text('ORDER RECEIPT / TAX INVOICE', pageWidth - margin, y + 3, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...dark);
  doc.text(`Order Ref: ${order.id}`, pageWidth - margin, y + 8.5, { align: 'right' });
  doc.setTextColor(...muted);
  doc.text(`Date: ${order.date}`, pageWidth - margin, y + 13, { align: 'right' });
  doc.text(`AWB / Dispatch: ${order.awb || 'Queued for Dispatch'}`, pageWidth - margin, y + 17.5, {
    align: 'right',
  });

  // Payment Status Pill
  const isCod = order.paymentMethod === 'Cash on Delivery (COD)';
  const paymentStatusLabel =
    order.paymentStatus || (isCod ? 'Payable on Delivery (COD)' : 'PAID IN FULL');
  doc.setFillColor(isCod ? 253 : 234, isCod ? 243 : 245, isCod ? 226 : 238);
  doc.roundedRect(pageWidth - margin - 46, y + 20, 46, 5.5, 1, 1, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(isCod ? 140 : 22, isCod ? 90 : 101, isCod ? 20 : 52);
  doc.text(paymentStatusLabel.toUpperCase(), pageWidth - margin - 23, y + 23.8, { align: 'center' });

  y += 30;
  doc.setDrawColor(...border);
  doc.line(margin, y, pageWidth - margin, y);
  y += 6;

  // Two Columns: Deliver To & Dispatch Summary
  const colGap = 6;
  const colWidth = (contentWidth - colGap) / 2;

  doc.setFillColor(...ivory);
  doc.setDrawColor(...border);
  doc.rect(margin, y, colWidth, 34, 'FD');
  doc.rect(margin + colWidth + colGap, y, colWidth, 34, 'FD');

  // Left Box: Consignee
  let ly = y + 5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...maroon);
  doc.text('BILL TO & SHIP TO (CONSIGNEE)', margin + 4, ly);

  ly += 5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...dark);
  doc.text(order.customerName || 'Valued Atelier Patron', margin + 4, ly);

  ly += 4.5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...muted);
  const addrLines = doc.splitTextToSize(
    `${order.shippingAddress || 'Sitapura Direct Dispatch'}, ${order.cityStatePin || 'Jaipur, Rajasthan'}`,
    colWidth - 8
  );
  doc.text(addrLines.slice(0, 2), margin + 4, ly);
  ly += Math.min(addrLines.length, 2) * 3.8 + 1.5;

  doc.setTextColor(...dark);
  doc.text(`Phone: ${order.customerPhone || 'N/A'}`, margin + 4, ly);
  if (order.customerEmail) {
    ly += 4;
    doc.setTextColor(...muted);
    doc.text(`Email: ${order.customerEmail}`, margin + 4, ly);
  }

  // Right Box: Payment & Dispatch
  let ry = y + 5;
  const rx = margin + colWidth + colGap + 4;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...maroon);
  doc.text('PAYMENT & CONSIGNMENT SUMMARY', rx, ry);

  const metaPairs: [string, string][] = [
    ['Payment Method:', order.paymentMethod || 'Prepaid UPI'],
    ['Fulfillment Status:', order.status || 'Confirmed'],
    ['Dispatch Center:', 'Sitapura Loom Atelier, Jaipur'],
    ['Total Garments:', `${order.itemsCount || 1} Piece(s)`],
    ['Exchange Policy:', '7-Day Easy Doorstep Exchange'],
  ];

  ry += 5;
  doc.setFontSize(8);
  metaPairs.forEach(([label, value]) => {
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...muted);
    doc.text(label, rx, ry);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...dark);
    doc.text(value, rx + 31, ry);
    ry += 4.6;
  });

  y += 42;

  // Itemized Garments Table Header
  const drawTableHeader = (posY: number) => {
    doc.setFillColor(...dark);
    doc.rect(margin, posY, contentWidth, 8, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(255, 255, 255);
    doc.text('#', margin + 3, posY + 5.2);
    doc.text('GARMENT DESCRIPTION & SKU', margin + 11, posY + 5.2);
    doc.text('SIZE / COLOR', margin + 106, posY + 5.2);
    doc.text('QTY', margin + 138, posY + 5.2, { align: 'right' });
    doc.text('UNIT RATE', margin + 160, posY + 5.2, { align: 'right' });
    doc.text('AMOUNT', pageWidth - margin - 3, posY + 5.2, { align: 'right' });
  };

  drawTableHeader(y);
  y += 8;

  const lineItems: OrderLineItem[] =
    order.items && order.items.length > 0
      ? order.items
      : [
          {
            productId: 'item-1',
            name: order.productName,
            sku: order.sku || 'ABH-JPR-01',
            size: order.size,
            color: 'Signature Shade',
            quantity: order.itemsCount || 1,
            price: Math.round((order.subtotal ?? order.totalAmount) / (order.itemsCount || 1)),
            image: order.productImage,
          },
        ];

  lineItems.forEach((item, index) => {
    const titleLines = doc.splitTextToSize(item.name, 88);
    const rowHeight = Math.max(12, titleLines.length * 4 + 6);

    if (y + rowHeight > 255) {
      doc.addPage();
      y = 18;
      drawTableHeader(y);
      y += 8;
    }

    if (index % 2 === 1) {
      doc.setFillColor(252, 250, 247);
      doc.rect(margin, y, contentWidth, rowHeight, 'F');
    }

    doc.setDrawColor(...border);
    doc.line(margin, y + rowHeight, pageWidth - margin, y + rowHeight);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...muted);
    doc.text(`${index + 1}`, margin + 3, y + 5.5);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...dark);
    doc.text(titleLines, margin + 11, y + 5.2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(...muted);
    doc.text(`SKU: ${item.sku || 'ABH-JPR'}`, margin + 11, y + 5.2 + titleLines.length * 4);

    doc.setFontSize(8);
    doc.setTextColor(...dark);
    doc.text(`${item.size} / ${item.color}`, margin + 106, y + 5.5);
    doc.text(`${item.quantity}`, margin + 138, y + 5.5, { align: 'right' });
    doc.text(formatInrAscii(item.price), margin + 160, y + 5.5, { align: 'right' });

    doc.setFont('helvetica', 'bold');
    doc.text(formatInrAscii(item.price * item.quantity), pageWidth - margin - 3, y + 5.5, {
      align: 'right',
    });

    y += rowHeight;
  });

  if (y > 225) {
    doc.addPage();
    y = 20;
  } else {
    y += 8;
  }

  // Totals Breakdown Box
  const computedSubtotal =
    order.subtotal ?? lineItems.reduce((sum, it) => sum + it.price * it.quantity, 0);
  const discount = order.discountAmount ?? 0;
  const shipping = order.shippingFee ?? 0;
  const gstIncluded = Math.round(order.totalAmount - order.totalAmount / 1.05);

  const summaryWidth = 82;
  const summaryX = pageWidth - margin - summaryWidth;

  doc.setFillColor(...ivory);
  doc.setDrawColor(...border);
  const summaryRowsCount = discount > 0 ? 5 : 4;
  const boxHeight = summaryRowsCount * 6 + 13;
  doc.rect(summaryX, y, summaryWidth, boxHeight, 'FD');

  let sy = y + 6;
  const drawSummaryRow = (label: string, val: string, isAccent = false) => {
    doc.setFont('helvetica', isAccent ? 'bold' : 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...(isAccent ? maroon : muted));
    doc.text(label, summaryX + 4, sy);
    doc.setTextColor(...(isAccent ? maroon : dark));
    doc.text(val, pageWidth - margin - 4, sy, { align: 'right' });
    sy += 6;
  };

  drawSummaryRow('Items Subtotal', formatInrAscii(computedSubtotal));
  if (discount > 0) {
    drawSummaryRow(
      `Coupon (${order.couponCode || 'APPLIED'})`,
      `-${formatInrAscii(discount)}`,
      true
    );
  }
  drawSummaryRow('Express Shipping', shipping === 0 ? 'FREE' : formatInrAscii(shipping));
  drawSummaryRow('5% Apparel GST (Included)', formatInrAscii(gstIncluded));

  // Grand Total Strip
  doc.setFillColor(...maroon);
  doc.rect(summaryX, sy - 1.5, summaryWidth, 9.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(255, 255, 255);
  doc.text('GRAND TOTAL', summaryX + 4, sy + 4.8);
  doc.text(formatInrAscii(order.totalAmount), pageWidth - margin - 4, sy + 4.8, { align: 'right' });

  // Left side Warranty & Atelier Notes alongside Summary
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...dark);
  doc.text('NOTES & ATELIER ASSURANCE', margin, y + 5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...muted);
  const assuranceNotes = [
    '1. All garments are 100% skin-friendly & inspected at our Sitapura factory.',
    '2. Eligible for 7-day easy doorstep size exchange or return from delivery date.',
    '3. Keep price tags & wash-care labels intact for returns/exchanges.',
    '4. This is a computer-generated Tax Invoice & Official Order Receipt.',
  ];
  let ny = y + 10;
  assuranceNotes.forEach((line) => {
    doc.text(line, margin, ny);
    ny += 4.5;
  });

  // Footer Bar
  const footerY = 278;
  doc.setDrawColor(...border);
  doc.line(margin, footerY - 6, pageWidth - margin, footerY - 6);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...dark);
  doc.text('Authorized Signatory — ABHIVYAKTI INDIA (Sitapura, Jaipur)', margin, footerY);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...muted);
  doc.text('Thank you for patronizing Indian handblock artistry.', pageWidth - margin, footerY, {
    align: 'right',
  });

  const safeId = (order.id || 'ORDER').replace(/[^A-Za-z0-9-_]/g, '');
  doc.save(`Abhivyakti-Receipt-${safeId}.pdf`);
}
