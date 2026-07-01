"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import type { CartLine, ShippingDetails } from "@/types/cart";
import type { RazorpaySuccessResponse } from "@/types/razorpay";
import { formatPrice } from "@/lib/utils";

const CHECKOUT_SCRIPT_SRC = "https://checkout.razorpay.com/v1/checkout.js";

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") return resolve(false);
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = CHECKOUT_SCRIPT_SRC;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function RazorpayButton({
  amount,
  shipping,
  lines,
  onSuccess,
}: {
  amount: number;
  shipping: ShippingDetails;
  lines: CartLine[];
  onSuccess: (orderId: string, mock: boolean) => void;
}) {
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/razorpay/status")
      .then((res) => res.json())
      .then((data) => setConfigured(Boolean(data.configured)))
      .catch(() => setConfigured(false));
  }, []);

  async function handleTestOrder() {
    setProcessing(true);
    setError(null);
    try {
      const res = await fetch("/api/woocommerce/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ shipping, lines }),
      });
      if (!res.ok) throw new Error("Order failed");
      const data = await res.json();
      onSuccess(String(data.order.id), true);
    } catch {
      setError("Something went wrong placing your order. Please try again.");
    } finally {
      setProcessing(false);
    }
  }

  async function handleRazorpayPay() {
    setProcessing(true);
    setError(null);
    try {
      const [scriptLoaded, orderRes] = await Promise.all([
        loadRazorpayScript(),
        fetch("/api/razorpay/create-order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ amount }),
        }).then((r) => r.json()),
      ]);

      if (!scriptLoaded || !orderRes.configured) {
        setError("Payment gateway unavailable. Please try again shortly.");
        setProcessing(false);
        return;
      }

      const razorpay = new window.Razorpay({
        key: orderRes.keyId,
        amount: orderRes.amount,
        currency: orderRes.currency,
        name: "AROGYVAN",
        description: "Wellness & Naturally",
        order_id: orderRes.orderId,
        prefill: {
          name: shipping.fullName,
          email: shipping.email,
          contact: shipping.phone,
        },
        theme: { color: "#C9A84C" },
        handler: async (response: RazorpaySuccessResponse) => {
          const verifyRes = await fetch("/api/razorpay/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              orderId: response.razorpay_order_id,
              paymentId: response.razorpay_payment_id,
              signature: response.razorpay_signature,
              shipping,
              lines,
            }),
          });
          const verifyData = await verifyRes.json();
          if (verifyRes.ok) {
            onSuccess(String(verifyData.order.id), false);
          } else {
            setError("Payment verification failed. Please contact support.");
          }
          setProcessing(false);
        },
        modal: { ondismiss: () => setProcessing(false) },
      });
      razorpay.open();
    } catch {
      setError("Something went wrong. Please try again.");
      setProcessing(false);
    }
  }

  return (
    <div>
      {configured === false && (
        <p className="mb-4 rounded-xl border border-gold/30 bg-gold/5 px-4 py-3 text-xs leading-relaxed text-cream/60">
          Razorpay isn&apos;t connected yet — this will place a test order
          (no payment is processed) so you can preview the full experience.
        </p>
      )}

      <button
        type="button"
        disabled={processing || configured === null}
        onClick={configured ? handleRazorpayPay : handleTestOrder}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-gold py-4 font-medium text-bg transition-transform hover:scale-[1.01] disabled:opacity-60"
      >
        {processing && <Loader2 className="h-4 w-4 animate-spin" />}
        {configured
          ? `Pay ${formatPrice(amount)} Securely`
          : `Place Test Order — ${formatPrice(amount)}`}
      </button>

      {error && <p className="mt-3 text-center text-xs text-bloom">{error}</p>}
    </div>
  );
}
