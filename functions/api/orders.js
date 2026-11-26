export async function onRequestPost({ request, env }) {
  let data;
  try { data = await request.json(); } catch { return Response.json({ error: "Données invalides." }, { status: 400 }); }
  const required = ["customer_name", "phone", "address", "payment_method"];
  if (required.some(k => typeof data[k] !== "string" || !data[k].trim())) {
    return Response.json({ error: "Veuillez renseigner vos coordonnées et le mode de paiement." }, { status: 400 });
  }
  if (!Array.isArray(data.items) || data.items.length < 1 || data.items.length > 30) {
    return Response.json({ error: "Le panier est vide ou invalide." }, { status: 400 });
  }
  const items = data.items.map(x => ({
    product_id: Number(x.product_id), name: String(x.name || "").slice(0,120),
    quantity: Math.max(1, Math.min(50, Number(x.quantity) || 1)),
    unit_price_xaf: Math.max(0, Number(x.unit_price_xaf) || 0)
  }));
  const total = items.reduce((sum, x) => sum + x.quantity * x.unit_price_xaf, 0);
  if (!Number.isSafeInteger(total) || total <= 0 || total > 1000000000) {
    return Response.json({ error: "Montant de commande invalide." }, { status: 400 });
  }
  try {
    const result = await env.DB.prepare(
      "INSERT INTO orders (customer_name, phone, city, address, items_json, total_xaf, payment_method) VALUES (?, ?, ?, ?, ?, ?, ?)"
    ).bind(data.customer_name.trim().slice(0,100), data.phone.trim().slice(0,30),
      String(data.city || "Port-Gentil").trim().slice(0,80), data.address.trim().slice(0,500),
      JSON.stringify(items), total, data.payment_method.trim().slice(0,40)).run();
    return Response.json({ ok: true, order_id: result.meta.last_row_id }, { status: 201 });
  } catch {
    return Response.json({ error: "La commande n'a pas pu être enregistrée. Réessayez plus tard." }, { status: 503 });
  }
}