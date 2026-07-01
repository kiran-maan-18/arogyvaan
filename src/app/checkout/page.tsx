"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/utils";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { RazorpayButton } from "@/components/checkout/RazorpayButton";
import type { ShippingDetails } from "@/types/cart";

export default function CheckoutPage() {
  const { lines, total, clearCart } = useCart();
  const router = useRouter();
  const [step, setStep] = useState<"shipping" | "payment">("shipping");
  const [shipping, setShipping] = useState<ShippingDetails | null>(null);

  function handleOrderSuccess(orderId: string, mock: boolean) {
    clearCart();
    router.push(
      `/order-success?orderId=${encodeURIComponent(orderId)}&mock=${mock}`,
    );
  }

  if (lines.length === 0) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 pt-24 text-center">
        <p className="font-heading text-3xl text-cream">Your bag is empty</p>
        <p className="mt-3 text-sm text-cream/55">
          Add a ritual to your bag before checking out.
        </p>
        <Link
          href="/products"
          className="mt-8 rounded-full bg-gold px-8 py-3 text-sm font-medium text-bg"
        >
          Shop Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-6 pt-32 pb-32">
      <h1 className="font-heading text-4xl text-cream md:text-5xl">Checkout</h1>

      <div className="mt-4 flex gap-6 text-xs tracking-wide uppercase">
        <span className={step === "shipping" ? "text-gold" : "text-cream/40"}>
          1. Shipping
        </span>
        <span className={step === "payment" ? "text-gold" : "text-cream/40"}>
          2. Payment
        </span>
      </div>

      <div className="mt-12 grid gap-16 lg:grid-cols-[1.4fr_1fr]">
        <div>
          {step === "shipping" && (
            <CheckoutForm
              defaultValues={shipping ?? undefined}
              onSubmit={(data) => {
                setShipping(data);
                setStep("payment");
              }}
            />
          )}

          {step === "payment" && shipping && (
            <div>
              <div className="mb-6 rounded-xl border border-cream/10 p-5 text-sm text-cream/70">
                <p className="text-cream">{shipping.fullName}</p>
                <p>
                  {shipping.addressLine1}
                  {shipping.addressLine2 ? `, ${shipping.addressLine2}` : ""}
                </p>
                <p>
                  {shipping.city}, {shipping.state} {shipping.pincode}
                </p>
                <p>{shipping.email} · {shipping.phone}</p>
                <button
                  type="button"
                  onClick={() => setStep("shipping")}
                  className="mt-3 text-xs text-gold hover:underline"
                >
                  Edit details
                </button>
              </div>

              <RazorpayButton
                amount={total}
                shipping={shipping}
                lines={lines}
                onSuccess={handleOrderSuccess}
              />
            </div>
          )}
        </div>

        <div className="h-fit rounded-2xl border border-cream/10 p-6">
          <p className="font-heading text-xl text-cream">Order Summary</p>
          <div className="mt-6 space-y-4">
            {lines.map((line) => (
              <div key={line.variantId} className="flex justify-between text-sm">
                <div>
                  <p className="text-cream/80">{line.name}</p>
                  <p className="text-xs text-cream/45">
                    {line.variantLabel} × {line.quantity}
                  </p>
                </div>
                <span className="text-cream/70">
                  {formatPrice(line.price * line.quantity)}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-between border-t border-cream/10 pt-4 font-heading text-lg text-cream">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <p className="mt-3 text-xs text-cream/40">
            Shipping calculated after order confirmation.
          </p>
        </div>
      </div>
    </div>
  );
}
