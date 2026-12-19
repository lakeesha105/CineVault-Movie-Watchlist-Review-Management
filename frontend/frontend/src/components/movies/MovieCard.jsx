import { Link } from "react-router-dom";
import { Heart, Pencil, Play, Check, Trash2 } from "lucide-react";
import MoviePoster from "./MoviePoster";
import MovieStatusBadge from "./MovieStatusBadge";
import Rating from "./Rating";
import IconButton from "./IconButton";
import useMovieActions from "../../hooks/useMovieActions";
import { metaLine } from "../../utils/format";

/**
 * Poster card used on every grid page.
 *  variant="library"  All Movies: badge, heart, edit, delete
 *  variant="favorite" Favorites: heart removes it, footer with rating + edit/delete
 *  variant="planned"  Watchlist (Planned): badge, heart, Start Watching + edit/delete
 *  variant="simple"   Dashboard "Recently Added": whole card is a link, no actions
 */
export default function MovieCard({ movie, variant = "library" }) {
  const { toggleFavorite, changeStatus, deleteMovie, isBusy } = useMovieActions();
  const busy = isBusy(movie.id);
  const details = `/movies/${movie.id}`;
  const edit = `/movies/${movie.id}/edit`;
  const shell = `group flex h-full flex-col overflow-hidden rounded-md border bg-surface-card transition-colors duration-state-change ${variant === "favorite" ? "border-outline hover:border-primary/50" : "border-outline hover:border-outline-strong"}`;

  const circle = "h-8 w-8 rounded-full bg-surface/80 backdrop-blur-sm hover:bg-surface";
  const heart = (
    <IconButton label={movie.isFavorite ? `Remove ${movie.title} from Favorites` : `Add ${movie.title} to Favorites`} onClick={() => toggleFavorite(movie)} disabled={busy}
      className={`${circle} ${movie.isFavorite ? "text-primary" : "text-on-surface-muted hover:text-primary"}`}>
      <Heart className={`h-4 w-4 ${movie.isFavorite ? "fill-current" : ""}`} />
    </IconButton>
  );

  if (variant === "simple") {
    return (
      <Link to={details} className={shell}>
        <div className="relative aspect-[2/3] overflow-hidden bg-surface-secondary">
          <MoviePoster movie={movie} zoom />
          <MovieStatusBadge status={movie.status} className="absolute left-2.5 top-2.5" />
        </div>
        <div className="flex flex-1 flex-col justify-between gap-1.5 p-gutter-md">
          <h3 className="font-title text-title-md text-on-surface-card">{movie.title}</h3>
          <div className="flex items-center justify-between gap-2 text-body-sm text-on-surface-muted">
            <span className="truncate">{metaLine(movie)}</span><Rating movie={movie} />
          </div>
        </div>
      </Link>
    );
  }

  return (
    <article className={shell}>
      <div className="relative aspect-[2/3] overflow-hidden bg-surface-secondary">
        <Link to={details} className="block h-full w-full" aria-label={`Open ${movie.title}`}><MoviePoster movie={movie} zoom /></Link>
        {variant !== "favorite" && <MovieStatusBadge status={movie.status} className="absolute left-2.5 top-2.5" />}
        <div className="absolute right-2 top-2 flex items-center gap-1">
          {heart}
          {variant === "library" && (
            <div className="hidden items-center gap-1 md:flex">
              <IconButton label={`Edit ${movie.title}`} to={edit} className={`${circle} text-on-surface opacity-0 focus-visible:opacity-100 group-hover:opacity-100`}><Pencil className="h-4 w-4" /></IconButton>
              <IconButton label={`Delete ${movie.title}`} onClick={() => deleteMovie(movie)} disabled={busy} className={`${circle} text-on-surface opacity-0 hover:!text-error focus-visible:opacity-100 group-hover:opacity-100`}><Trash2 className="h-4 w-4" /></IconButton>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-2 p-gutter-md">
        <div className="flex flex-col gap-1.5">
          <Link to={details} className="font-title text-title-md text-on-surface-card transition-colors hover:text-on-primary-container">{movie.title}</Link>
          {variant === "library" ? (
            <div className="flex items-center justify-between gap-2 text-body-sm text-on-surface-muted">
              <span className="truncate">{metaLine(movie)}</span><Rating movie={movie} />
            </div>
          ) : (
            <p className="truncate font-body text-body-sm text-on-surface-muted">{metaLine(movie)}</p>
          )}
        </div>

        {variant === "library" && (
          <div className="flex items-center justify-end gap-1 border-t border-outline pt-2 md:hidden">
            <IconButton label={`Edit ${movie.title}`} to={edit} className="rounded p-1.5 text-on-surface-muted hover:text-on-surface"><Pencil className="h-4 w-4" /></IconButton>
            <IconButton label={`Delete ${movie.title}`} onClick={() => deleteMovie(movie)} disabled={busy} className="rounded p-1.5 text-on-surface-muted hover:text-on-error-container"><Trash2 className="h-4 w-4" /></IconButton>
          </div>
        )}

        {variant === "favorite" && (
          <div className="flex items-center justify-between border-t border-outline pt-2">
            <Rating movie={movie} />
            <div className="flex items-center gap-1">
              <IconButton label={`Edit ${movie.title}`} to={edit} className="rounded p-1 text-on-surface-muted hover:text-on-surface"><Pencil className="h-3.5 w-3.5" /></IconButton>
              <IconButton label={`Delete ${movie.title}`} onClick={() => deleteMovie(movie)} disabled={busy} className="rounded p-1 text-on-surface-muted hover:text-on-error-container"><Trash2 className="h-3.5 w-3.5" /></IconButton>
            </div>
          </div>
        )}

        {variant === "planned" && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-outline pt-2">
            <button type="button" onClick={() => changeStatus(movie, "WATCHING")} disabled={busy}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded bg-warning-container px-3 py-1.5 font-label text-label-sm text-on-warning-container transition-opacity hover:opacity-90">
              <Play className="h-3.5 w-3.5" aria-hidden="true" /> Start Watching
            </button>
            <div className="flex items-center gap-1">
              <IconButton label={`Mark ${movie.title} as Watched`} onClick={() => changeStatus(movie, "WATCHED")} disabled={busy} className="rounded p-1.5 text-on-surface-muted hover:bg-surface-elevated hover:text-on-success-container"><Check className="h-4 w-4" /></IconButton>
              <IconButton label={`Edit ${movie.title}`} to={edit} className="rounded p-1.5 text-on-surface-muted hover:bg-surface-elevated hover:text-on-surface"><Pencil className="h-4 w-4" /></IconButton>
              <IconButton label={`Delete ${movie.title}`} onClick={() => deleteMovie(movie)} disabled={busy} className="rounded p-1.5 text-on-surface-muted hover:bg-error-container hover:text-on-error-container"><Trash2 className="h-4 w-4" /></IconButton>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
