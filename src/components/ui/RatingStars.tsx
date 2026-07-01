import { Star } from "lucide-react";

interface RatingStarsProps {
  rating: number;
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
  reviewCount?: number;
}

export default function RatingStars({
  rating,
  size = "sm",
  showValue = false,
  reviewCount,
}: RatingStarsProps) {
  const sizeClasses = {
    sm: "w-3.5 h-3.5",
    md: "w-4 h-4",
    lg: "w-5 h-5",
  };

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${sizeClasses[size]} ${
              star <= Math.round(rating)
                ? "star-filled fill-current"
                : "star-empty"
            }`}
          />
        ))}
      </div>
      {showValue && (
        <span className="text-sm font-semibold text-navy-800 dark:text-cream-100">
          {rating.toFixed(1)}
        </span>
      )}
      {reviewCount !== undefined && (
        <span className="text-xs text-muted dark:text-dark-muted">
          ({reviewCount.toLocaleString()}개 리뷰)
        </span>
      )}
    </div>
  );
}
