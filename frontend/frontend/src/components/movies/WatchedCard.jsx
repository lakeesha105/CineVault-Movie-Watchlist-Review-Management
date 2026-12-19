import { Link } from "react-router-dom";
import { ArrowUpRight, CalendarCheck, Heart, Pencil, Trash2 } from "lucide-react";
import MoviePoster from "./MoviePoster";
import Rating from "./Rating";
import IconButton from "./IconButton";
import useMovieActions from "../../hooks/useMovieActions";
import { formatDate, hasRating, metaLine } from "../../utils/format";

/** Diary-style card for the Watched Movies page: poster, rating, review preview, watched date. */
export default function WatchedCard({ movie }) {
  const { toggleFavorite, deleteMovie, isBusy } = useMovieActions();
  const busy = isBusy(movie.id);
  const details = `/movies/${movie.id}`;
  const watched = formatDate(movie.watchedDate);

  return (
    <article className="flex h-full flex-col gap-gutter-md rounded-md border border-outline bg-surface-card p-gutter-md sm:flex-row">
      <Link to={details} aria-label={`Open ${movie.title}`} className="group aspect-[2/3] w-28 shrink-0 self-start overflow-hidden rounded bg-surface-secondary">
        <MoviePoster movie={movie} zoom compact />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-gutter-sm">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <Link to={details} className="block break-words font-title text-title-md text-on-surface-card transition-colors hover:text-on-primary-container">{movie.title}</Link>
              <p className="font-body text-body-sm text-on-surface-muted">{metaLine(movie, ["releaseYear", "genre", "duration"])}</p>
            </div>
            {hasRating(movie) && <span className="shrink-0 rounded bg-surface-secondary px-2.5 py-1"><Rating movie={movie} /></span>}
          </div>
          <p className="mt-2 line-clamp-2 text-pretty font-body text-body-sm text-on-surface-muted">
            {movie.review ? `“${movie.review}”` : "No personal review written yet."}
          </p>
        </div>
        <footer className="flex items-center justify-between gap-2 border-t border-outline pt-gutter-sm">
          <span className="inline-flex items-center gap-1.5 font-mono text-label-sm tabular-nums text-on-surface-muted">
            <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" /> {watched || "Date not recorded"}
          </span>
          <div className="flex items-center gap-1">
            <IconButton label={movie.isFavorite ? `Remove ${movie.title} from Favorites` : `Add ${movie.title} to Favorites`} onClick={() => toggleFavorite(movie)} disabled={busy}
              className={`rounded p-1.5 hover:bg-surface-elevated ${movie.isFavorite ? "text-primary" : "text-on-surface-muted hover:text-primary"}`}>
              <Heart className={`h-4 w-4 ${movie.isFavorite ? "fill-current" : ""}`} />
            </IconButton>
            <IconButton label={`View ${movie.title} details`} to={details} className="rounded p-1.5 text-on-surface-muted hover:bg-surface-elevated hover:text-on-surface"><ArrowUpRight className="h-4 w-4" /></IconButton>
            <IconButton label={`Edit ${movie.title}`} to={`/movies/${movie.id}/edit`} className="rounded p-1.5 text-on-surface-muted hover:bg-surface-elevated hover:text-on-surface"><Pencil className="h-4 w-4" /></IconButton>
            <IconButton label={`Delete ${movie.title}`} onClick={() => deleteMovie(movie)} disabled={busy} className="rounded p-1.5 text-on-surface-muted hover:bg-error-container hover:text-on-error-container"><Trash2 className="h-4 w-4" /></IconButton>
          </div>
        </footer>
      </div>
    </article>
  );
}
