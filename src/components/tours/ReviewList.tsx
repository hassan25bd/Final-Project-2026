import { RatingStars } from "@/components/ui/RatingStars";
import type { TourReview } from "@/types";

export function ReviewList({ reviews }: { reviews: TourReview[] }) {
  if (reviews.length === 0) {
    return <p className="text-sm text-slate-500">No reviews yet — be the first to share your experience.</p>;
  }

  const sorted = [...reviews].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <div className="flex flex-col gap-5">
      {sorted.map((review, i) => (
        <div key={review._id ?? i} className="border-b border-slate-100 pb-5 last:border-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-full bg-teal-50 text-xs font-semibold text-teal-700">
                {review.userName
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </span>
              <span className="text-sm font-semibold text-slate-900">{review.userName}</span>
            </div>
            <span className="text-xs text-slate-400">
              {new Date(review.createdAt).toLocaleDateString(undefined, {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </span>
          </div>
          <div className="mt-2">
            <RatingStars rating={review.rating} size={14} />
          </div>
          <p className="mt-2 text-sm text-slate-600">{review.comment}</p>
        </div>
      ))}
    </div>
  );
}
