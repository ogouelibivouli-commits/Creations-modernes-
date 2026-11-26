export async function onRequestGet({ env }) {
  try {
    const { results = [] } = await env.DB.prepare(
      "SELECT id, name, description, price_xaf, image_url, category FROM products WHERE active = 1 ORDER BY id DESC"
    ).all();
    return Response.json({ products: results });
  } catch (error) {
    return Response.json({ error: "Catalogue temporairement indisponible." }, { status: 503 });
  }
}