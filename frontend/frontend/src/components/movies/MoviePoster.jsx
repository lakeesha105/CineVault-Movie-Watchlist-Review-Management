import { useState } from "react";
import { Film } from "lucide-react";

/**
 * Poster image with a designed fallback, used when a movie has no posterUrl
 * or the image address fails to load. Parent decides size (fills its box).
 */
export default function MoviePoster({ movie, className = "", zoom = false, compact = false }) {
  const [failedUrl, setFailedUrl] = useState("");
  const showImage = movie.posterUrl && failedUrl !== movie.posterUrl;

  if (showImage) {
    return (
      <img
        src={movie.posterUrl}
        alt={`${movie.title} poster`}
        loading="lazy"
        onError={() => setFailedUrl(movie.posterUrl)}
        className={`h-full w-full object-cover ${zoom ? "transition-transform duration-poster-zoom ease-poster-zoom group-hover:scale-105" : ""} ${className}`}
      />
    );
  }
  return (
    <div role="img" aria-label={`${movie.title} (no poster)`}
      className={`relative flex h-full w-full flex-col items-center justify-center gap-2 overflow-hidden bg-gradient-to-br from-surface-elevated via-surface-card to-surface-secondary p-3 text-center ${className}`}>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(229,9,20,0.18),transparent_55%)]" />
      <Film className={`relative text-on-surface-muted ${compact ? "h-5 w-5" : "h-8 w-8"}`} aria-hidden="true" />
      {!compact && (
        <>
          <span className="relative line-clamp-3 break-words font-title text-title-md text-on-surface">{movie.title}</span>
          {movie.releaseYear && <span className="relative font-mono text-label-sm tabular-nums text-on-surface-muted">{movie.releaseYear}</span>}
        </>
      )}
    </div>
  );
}
