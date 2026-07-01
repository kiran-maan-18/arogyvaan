"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { ShippingDetails } from "@/types/cart";

const shippingSchema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(10, "Enter a valid phone number"),
  addressLine1: z.string().min(4, "Enter your address"),
  addressLine2: z.string().optional(),
  city: z.string().min(2, "Enter your city"),
  state: z.string().min(2, "Enter your state"),
  pincode: z.string().min(5, "Enter a valid pincode"),
});

const inputClass =
  "w-full rounded-xl border border-cream/15 bg-transparent px-4 py-3 text-sm text-cream placeholder:text-cream/35 focus:border-gold focus:outline-none";
const labelClass = "mb-1.5 block text-xs tracking-wide text-cream/50 uppercase";

export function CheckoutForm({
  onSubmit,
  defaultValues,
}: {
  onSubmit: (data: ShippingDetails) => void;
  defaultValues?: Partial<ShippingDetails>;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ShippingDetails>({
    resolver: zodResolver(shippingSchema),
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label className={labelClass}>Full Name</label>
        <input className={inputClass} {...register("fullName")} />
        {errors.fullName && (
          <p className="mt-1 text-xs text-bloom">{errors.fullName.message}</p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Email</label>
          <input type="email" className={inputClass} {...register("email")} />
          {errors.email && (
            <p className="mt-1 text-xs text-bloom">{errors.email.message}</p>
          )}
        </div>
        <div>
          <label className={labelClass}>Phone</label>
          <input type="tel" className={inputClass} {...register("phone")} />
          {errors.phone && (
            <p className="mt-1 text-xs text-bloom">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className={labelClass}>Address Line 1</label>
        <input className={inputClass} {...register("addressLine1")} />
        {errors.addressLine1 && (
          <p className="mt-1 text-xs text-bloom">{errors.addressLine1.message}</p>
        )}
      </div>

      <div>
        <label className={labelClass}>Address Line 2 (optional)</label>
        <input className={inputClass} {...register("addressLine2")} />
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label className={labelClass}>City</label>
          <input className={inputClass} {...register("city")} />
          {errors.city && (
            <p className="mt-1 text-xs text-bloom">{errors.city.message}</p>
          )}
        </div>
        <div>
          <label className={labelClass}>State</label>
          <input className={inputClass} {...register("state")} />
          {errors.state && (
            <p className="mt-1 text-xs text-bloom">{errors.state.message}</p>
          )}
        </div>
        <div>
          <label className={labelClass}>Pincode</label>
          <input className={inputClass} {...register("pincode")} />
          {errors.pincode && (
            <p className="mt-1 text-xs text-bloom">{errors.pincode.message}</p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-full bg-gold py-3.5 font-medium text-bg transition-transform hover:scale-[1.01] disabled:opacity-60"
      >
        Continue To Payment
      </button>
    </form>
  );
}
