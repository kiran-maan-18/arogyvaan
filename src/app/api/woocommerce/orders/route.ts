import { NextResponse } from "next/server";
import { createWooOrder, buildOrderPayload } from "@/lib/woocommerce";
import type { CartLine, ShippingDetails } from "@/types/cart";

interface OrderRequestBody {
  shipping: ShippingDetails;
  lines: CartLine[];
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as OrderRequestBody | null;

  if (!body?.shipping || !body?.lines?.length) {
    return NextResponse.json({ error: "Missing order details" }, { status: 400 });
  }

  const payload = buildOrderPayload(body.shipping, body.lines, "cod", "Test Mode Order");
  const order = await createWooOrder(payload);
  return NextResponse.json({ order });
}
