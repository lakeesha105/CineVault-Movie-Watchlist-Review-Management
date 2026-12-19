import { Star } from "lucide-react";
import { hasRating } from "../../utils/format";

/** Gold star + number in JetBrains Mono. `unratedLabel` shows when there is no rating. */
export default function Rating({ movie, suffix = false, unratedLabel = "Unrated", className = "" }) {
  if (!hasRating(movie)) return <span className="font-label text-label-sm text-on-surface-muted">{unratedLabel}</span>;
  return (
    <span className={`inline-flex items-center gap-1 font-mono text-label-md tabular-nums text-rating ${className}`}>
      <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
      {movie.rating}{suffix && " / 10"}
    </span>
  );
}
