import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

interface OrderSuccessPageProps {
  searchParams: Promise<{ orderId?: string; mock?: string }>;
}

export default async function OrderSuccessPage({
  searchParams,
}: OrderSuccessPageProps) {
  const { orderId, mock } = await searchParams;
  const isMock = mock === "true";

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-6 pt-24 text-center">
      <CheckCircle2 className="h-14 w-14 text-gold" strokeWidth={1.2} />
      <h1 className="mt-6 font-heading text-4xl text-cream md:text-5xl">
        Your Ritual Is On Its Way
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/60">
        Thank you for choosing AROGYVAN. A confirmation has been sent to your
        inbox and your order is being prepared with care.
      </p>

      {orderId && (
        <p className="mt-6 rounded-full border border-cream/15 px-5 py-2 text-xs tracking-wide text-cream/60 uppercase">
          Order #{orderId}
        </p>
      )}

      {isMock && (
        <p className="mt-6 max-w-md rounded-xl border border-gold/30 bg-gold/5 px-5 py-3 text-xs leading-relaxed text-cream/55">
          This was placed in test mode — connect your WooCommerce and
          Razorpay credentials to process real orders and payments.
        </p>
      )}

      <Link
        href="/products"
        className="mt-10 rounded-full bg-gold px-8 py-3.5 text-sm font-medium text-bg transition-transform hover:scale-105"
      >
        Continue Exploring Rituals
      </Link>
    </div>
  );
}
