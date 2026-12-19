import { Link } from "react-router-dom";
import { ArrowUpRight, CheckCircle2, ChevronRight, Heart, Pencil, Trash2, Check } from "lucide-react";
import MoviePoster from "./MoviePoster";
import MovieStatusBadge from "./MovieStatusBadge";
import IconButton from "./IconButton";
import useMovieActions from "../../hooks/useMovieActions";
import { metaLine } from "../../utils/format";

/**
 * Horizontal card for "Currently Watching" movies.
 *  variant="compact" (Dashboard): Mark as Watched + chevron to details
 *  variant="full"    (Watchlist):  heart, View Details, Mark Watched, edit, delete
 */
export default function WatchingCard({ movie, variant = "compact" }) {
  const { toggleFavorite, changeStatus, deleteMovie, isBusy } = useMovieActions();
  const busy = isBusy(movie.id);
  const details = `/movies/${movie.id}`;
  const full = variant === "full";

  return (
    <article className="flex h-full flex-col justify-between gap-gutter-md rounded-md border border-outline bg-surface-card p-gutter-md">
      <div className="flex gap-gutter-md">
        <Link to={details} aria-label={`Open ${movie.title}`} className={`${full ? "w-24" : "w-20"} group aspect-[2/3] shrink-0 overflow-hidden rounded bg-surface-secondary`}>
          <MoviePoster movie={movie} zoom compact />
        </Link>
        <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
          <div className="min-w-0">
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <MovieStatusBadge status={movie.status} withIcon={!full} />
              {full && (
                <button type="button" onClick={() => toggleFavorite(movie)} disabled={busy} aria-pressed={movie.isFavorite}
                  aria-label={movie.isFavorite ? `Remove ${movie.title} from Favorites` : `Add ${movie.title} to Favorites`}
                  className={`transition-colors hover:scale-110 ${movie.isFavorite ? "text-primary" : "text-on-surface-muted hover:text-primary"}`}>
                  <Heart className={`h-4 w-4 ${movie.isFavorite ? "fill-current" : ""}`} />
                </button>
              )}
            </div>
            <Link to={details} className="block break-words font-title text-title-md text-on-surface-card transition-colors hover:text-on-primary-container">{movie.title}</Link>
            <p className="mt-0.5 font-body text-body-sm text-on-surface-muted">{metaLine(movie, ["releaseYear", "genre", "duration"])}</p>
          </div>
          {full ? (
            <Link to={details} className="inline-flex items-center gap-1 font-label text-label-md text-on-surface-muted transition-colors hover:text-on-surface">
              View Details <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          ) : (
            movie.director && <p className="truncate font-body text-body-sm text-on-surface-muted">Dir. {movie.director}</p>
          )}
        </div>
      </div>

      <footer className="flex items-center justify-between gap-2 border-t border-outline pt-gutter-sm">
        {full ? (
          <button type="button" onClick={() => changeStatus(movie, "WATCHED")} disabled={busy}
            className="inline-flex items-center gap-1.5 rounded bg-success-container px-3 py-1.5 font-label text-label-sm text-on-success-container transition-opacity hover:opacity-90">
            <Check className="h-3.5 w-3.5" aria-hidden="true" /> Mark Watched
          </button>
        ) : (
          <button type="button" onClick={() => changeStatus(movie, "WATCHED")} disabled={busy}
            className="inline-flex items-center gap-1.5 font-label text-label-md text-on-surface transition-colors duration-state-change hover:text-on-success-container">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Mark as Watched
          </button>
        )}
        {full ? (
          <div className="flex items-center gap-1">
            <IconButton label={`Edit ${movie.title}`} to={`/movies/${movie.id}/edit`} className="rounded p-1.5 text-on-surface-muted hover:bg-surface-elevated hover:text-on-surface"><Pencil className="h-4 w-4" /></IconButton>
            <IconButton label={`Delete ${movie.title}`} onClick={() => deleteMovie(movie)} disabled={busy} className="rounded p-1.5 text-on-surface-muted hover:bg-error-container hover:text-on-error-container"><Trash2 className="h-4 w-4" /></IconButton>
          </div>
        ) : (
          <IconButton label={`Open ${movie.title} details`} to={details} className="h-8 w-8 rounded text-on-surface-muted hover:bg-surface-elevated hover:text-on-surface"><ChevronRight className="h-4 w-4" /></IconButton>
        )}
      </footer>
    </article>
  );
}
