import { NextResponse } from "next/server";
import { verifyRazorpaySignature } from "@/lib/razorpay";
import { createWooOrder, buildOrderPayload } from "@/lib/woocommerce";
import type { CartLine, ShippingDetails } from "@/types/cart";

interface VerifyRequestBody {
  orderId: string;
  paymentId: string;
  signature: string;
  shipping: ShippingDetails;
  lines: CartLine[];
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as VerifyRequestBody | null;

  if (!body?.orderId || !body?.paymentId || !body?.signature) {
    return NextResponse.json({ error: "Missing payment details" }, { status: 400 });
  }

  const valid = verifyRazorpaySignature({
    orderId: body.orderId,
    paymentId: body.paymentId,
    signature: body.signature,
  });

  if (!valid) {
    return NextResponse.json(
      { error: "Payment signature verification failed" },
      { status: 400 },
    );
  }

  const payload = buildOrderPayload(
    body.shipping,
    body.lines,
    "razorpay",
    `Razorpay (${body.paymentId})`,
  );

  const order = await createWooOrder(payload);
  return NextResponse.json({ order });
}
