import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
  className?: string;
}

export function Button({ href, children, variant = "primary", className }: ButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-full px-8 py-3.5 text-sm tracking-wide transition-all duration-300",
        variant === "primary" &&
          "bg-gold text-bg hover:scale-105 hover:shadow-[0_0_30px_rgba(201,168,76,0.4)]",
        variant === "outline" &&
          "border border-cream/30 text-cream hover:border-gold hover:text-gold",
        className,
      )}
    >
      {children}
    </Link>
  );
}
