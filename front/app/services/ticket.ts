import type { Table } from "../types";

/**
 * Abre el ticket del pedido actual en una ventana nueva y dispara la impresión.
 * El usuario puede imprimir o "Guardar como PDF" desde el diálogo del navegador.
 * Interfaz preparada para sustituir por generación de PDF con jspdf u otra librería.
 */
export function openTicketAsPdf(table: Table): void {
  const order = table.currentOrder;
  const items = order?.items ?? [];
  if (!order || items.length === 0) return;

  const dateTime = new Date().toLocaleString("es-ES", {
    dateStyle: "short",
    timeStyle: "short",
  });
  const total = Number(order.total ?? 0).toFixed(2);

  const itemsHtml = items
    .map((item) => {
      const lineTotal = (Number(item.price) * item.quantity).toFixed(2);
      const modifiers =
        item.selectedModifiers?.length > 0
          ? `<div style="font-size:10px;color:#666;margin-left:8px">${item.selectedModifiers.map((m) => m.name).join(", ")}</div>`
          : "";
      return `
        <div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px dashed #ccc">
          <div>
            <span>${item.quantity}x ${escapeHtml(item.name)}</span>
            ${modifiers}
          </div>
          <span>${lineTotal}€</span>
        </div>`;
    })
    .join("");

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Ticket - Mesa ${escapeHtml(table.name)}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Courier New", monospace; font-size: 12px; padding: 12px; max-width: 80mm; margin: 0 auto; }
    @media print { body { padding: 0; } }
    .header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 8px; margin-bottom: 8px; }
    .header h1 { font-size: 14px; }
    .meta { font-size: 10px; color: #666; margin-bottom: 12px; }
    .total { font-weight: bold; font-size: 14px; margin-top: 12px; padding-top: 8px; border-top: 2px solid #000; display: flex; justify-content: space-between; }
  </style>
</head>
<body>
  <div class="header">
    <h1>Comandero Pro</h1>
    <div class="meta">Mesa ${escapeHtml(table.name)} · ${dateTime}</div>
  </div>
  <div class="items">${itemsHtml}</div>
  <div class="total"><span>TOTAL</span><span>${total}€</span></div>
</body>
</html>`;

  const win = window.open("", "_blank");
  if (!win) return;
  win.document.write(html);
  win.document.close();
  win.onload = () => {
    win.focus();
    win.print();
  };
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
