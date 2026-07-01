import { Star } from "lucide-react";
import type { ProductReview } from "@/types/product";

export function ReviewList({ reviews }: { reviews: ProductReview[] }) {
  return (
    <div className="space-y-6">
      {reviews.map((review, i) => (
        <div key={i} className="rounded-2xl border border-cream/10 p-6">
          <div className="flex items-center justify-between">
            <p className="font-heading text-lg text-cream">{review.title}</p>
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, star) => (
                <Star
                  key={star}
                  className={
                    star < review.rating
                      ? "h-3.5 w-3.5 fill-gold text-gold"
                      : "h-3.5 w-3.5 text-cream/20"
                  }
                  strokeWidth={0}
                />
              ))}
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-cream/60">
            {review.body}
          </p>
          <p className="mt-4 text-xs tracking-wide text-cream/35 uppercase">
            {review.author} ·{" "}
            {new Date(review.date).toLocaleDateString("en-IN", {
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>
      ))}
    </div>
  );
}
