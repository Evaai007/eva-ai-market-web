import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const publicFields = [
  "id",
  "category",
  "name",
  "subtitle",
  "price_usd",
  "unlimited_stock",
  "warranty_days",
  "access_label",
  "official_price_label",
  "purchase_mode",
  "card_tone",
  "logo_url",
  "brand_domain"
].join(",");

export async function GET() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;

  if (!url || !serviceKey) {
    return NextResponse.json(
      { error: "The catalog service is not configured in this deployment." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const endpoint = new URL("/rest/v1/store_products", url);
    endpoint.searchParams.set("select", publicFields);
    endpoint.searchParams.set("active", "eq.true");
    endpoint.searchParams.set("order", "sort_order.asc");

    const response = await fetch(endpoint, {
      headers: {
        apikey: serviceKey,
        authorization: "Bearer " + serviceKey
      },
      cache: "no-store"
    });

    const body = await response.json().catch(() => []);
    if (!response.ok || !Array.isArray(body)) {
      return NextResponse.json(
        { error: "Could not load the product catalog." },
        { status: 502, headers: { "Cache-Control": "no-store" } }
      );
    }

    const products = body.map((product) => ({
      id: product.id,
      category: product.category,
      name: product.name,
      subtitle: product.subtitle,
      price_usd: product.price_usd,
      unlimited_stock: product.unlimited_stock,
      warranty_days: product.warranty_days,
      access_label: product.access_label,
      official_price_label: String(product.official_price_label || "").trim() || null,
      purchase_mode: product.purchase_mode,
      card_tone: product.card_tone,
      logo_url: product.logo_url,
      brand_domain: product.brand_domain
    }));

    return NextResponse.json(
      { products },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { error: "The catalog service is temporarily unavailable." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}
