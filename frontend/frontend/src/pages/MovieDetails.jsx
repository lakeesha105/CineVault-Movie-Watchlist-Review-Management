import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Clapperboard, Heart, Pencil, Star, Trash2 } from "lucide-react";
import useMovie from "../hooks/useMovie";
import useMovieActions from "../hooks/useMovieActions";
import useDocumentTitle from "../hooks/useDocumentTitle";
import MoviePoster from "../components/movies/MoviePoster";
import MovieStatusBadge from "../components/movies/MovieStatusBadge";
import EmptyState from "../components/common/EmptyState";
import ErrorState from "../components/common/ErrorState";
import { BlockSkeleton } from "../components/common/LoadingState";
import { STATUS, STATUS_KEYS, formatDate, formatDuration, hasRating } from "../utils/format";

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { movie, loading, error, notFound, setMovie, retry } = useMovie(id);
  const { toggleFavorite, changeStatus, deleteMovie, isBusy } = useMovieActions();
  useDocumentTitle(movie?.title || "Movie Details");

  if (loading) return <div className="flex flex-col gap-gutter-lg"><BlockSkeleton className="h-80" /><BlockSkeleton className="h-48" /></div>;
  if (notFound) return <EmptyState icon={Clapperboard} title="Movie not found" text="This movie doesn't exist or was deleted." actionLabel="Back to All Movies" to="/movies" />;
  if (error) return <ErrorState message={error} onRetry={retry} title="Couldn't load this movie" />;

  const busy = isBusy(movie.id);
  const onStatus = async (e) => { const updated = await changeStatus(movie, e.target.value); if (updated) setMovie(updated); };
  const onFavorite = async () => { const updated = await toggleFavorite(movie); if (updated) setMovie(updated); };
  const onDelete = async () => { if (await deleteMovie(movie)) navigate("/movies", { replace: true }); };
  const infoRows = [
    ["Current Status", STATUS[movie.status].label],
    ["Date Added", formatDate(movie.addedDate) || "—"],
    ["Watched Date", formatDate(movie.watchedDate) || (movie.status === "WATCHED" ? "Not recorded" : "Not completed yet")],
    ["Runtime", movie.duration ? `${movie.duration} min` : "—"],
  ];

  return (
    <div className="flex flex-col gap-gutter-xl">
      <Link to="/movies" className="inline-flex items-center gap-1.5 self-start font-label text-label-md text-on-surface-muted transition-colors hover:text-on-surface"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to collection</Link>

      <section className="relative overflow-hidden rounded-lg border border-outline bg-surface-secondary">
        <div className="absolute inset-0" aria-hidden="true">
          {movie.posterUrl && <img src={movie.posterUrl} alt="" className="h-full w-full scale-110 object-cover opacity-40 blur-sm" onError={(e) => { e.currentTarget.style.display = "none"; }} />}
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/85 to-surface/40" />
        </div>
        <div className="relative z-10 flex flex-col items-start gap-gutter-lg p-gutter-lg md:flex-row md:items-end lg:gap-gutter-xl lg:p-gutter-xl">
          <div className="aspect-[2/3] w-44 shrink-0 overflow-hidden rounded-md border border-outline-strong bg-surface-card shadow-2xl sm:w-52"><MoviePoster movie={movie} /></div>
          <div className="flex min-w-0 flex-1 flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center gap-2.5">
              <MovieStatusBadge status={movie.status} withIcon size="md" className="!px-3 !py-1" />
              {hasRating(movie) && (
                <span className="inline-flex items-center gap-1 rounded-full border border-outline bg-surface-card/90 px-3 py-1 font-mono text-label-md tabular-nums text-rating"><Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" /> {movie.rating} / 10</span>
              )}
              {movie.isFavorite && <span className="inline-flex items-center gap-1 rounded-full bg-primary-container px-3 py-1 font-label text-label-sm text-on-primary-container"><Heart className="h-3.5 w-3.5 fill-current" aria-hidden="true" /> Favorite</span>}
            </div>
            <div>
              <h1 className="break-words font-display text-display-lg-mobile text-balance text-on-surface lg:text-display-lg">{movie.title}</h1>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-body text-body-md text-on-surface-muted">
                {movie.releaseYear && <span className="font-mono tabular-nums">{movie.releaseYear}</span>}
                {movie.genre && <><span aria-hidden="true">·</span><span>{movie.genre}</span></>}
                {movie.duration && <><span aria-hidden="true">·</span><span className="font-mono tabular-nums">{formatDuration(movie.duration)} ({movie.duration} min)</span></>}
                {movie.director && <><span aria-hidden="true">·</span><span>Directed by <strong className="font-medium text-on-surface">{movie.director}</strong></span></>}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm pt-2">
              <div className="flex items-center gap-2 rounded border border-outline bg-surface-card px-3 py-2">
                <label htmlFor="status-select" className="font-label text-label-sm text-on-surface-muted">Status:</label>
                <select id="status-select" value={movie.status} onChange={onStatus} disabled={busy} className="border-0 bg-transparent p-0 pr-2 font-label text-label-md text-on-surface focus:outline-none">
                  {STATUS_KEYS.map((k) => <option key={k} value={k}>{STATUS[k].label}</option>)}
                </select>
              </div>
              <button type="button" onClick={onFavorite} disabled={busy} aria-pressed={movie.isFavorite}
                className={`inline-flex items-center gap-2 rounded border px-gutter-md py-2.5 font-label text-label-md transition-opacity hover:opacity-90 ${movie.isFavorite ? "border-primary/40 bg-primary-container text-on-primary-container" : "border-outline bg-surface-card text-on-surface"}`}>
                <Heart className={`h-4 w-4 ${movie.isFavorite ? "fill-current" : ""}`} aria-hidden="true" /> {movie.isFavorite ? "Remove from Favorites" : "Add to Favorites"}
              </button>
              <Link to={`/movies/${movie.id}/edit`} className="inline-flex items-center gap-2 rounded border border-outline bg-surface-card px-gutter-md py-2.5 font-label text-label-md text-on-surface transition-colors hover:bg-surface-elevated"><Pencil className="h-4 w-4" aria-hidden="true" /> Edit Movie</Link>
              <button type="button" onClick={onDelete} disabled={busy} className="inline-flex items-center gap-2 rounded border border-error/30 bg-error-container px-gutter-md py-2.5 font-label text-label-md text-on-error-container transition-colors hover:bg-error hover:text-on-error"><Trash2 className="h-4 w-4" aria-hidden="true" /> Delete Movie</button>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 items-start gap-gutter-lg lg:grid-cols-3">
        <div className="flex flex-col gap-gutter-lg lg:col-span-2">
          <article className="flex flex-col gap-gutter-sm rounded-md border border-outline bg-surface-card p-gutter-lg">
            <h2 className="font-headline text-headline-sm text-on-surface-card">Synopsis</h2>
            <p className="max-w-prose whitespace-pre-line break-words text-pretty font-body text-body-lg text-on-surface-muted">{movie.description || "No synopsis added yet."}</p>
          </article>
          <article className="flex flex-col gap-gutter-md rounded-md border border-outline bg-surface-card p-gutter-lg">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-headline-sm text-on-surface-card">Personal Review</h2>
              {hasRating(movie) && <span className="inline-flex items-center gap-1.5 rounded bg-surface-secondary px-3 py-1 font-mono text-label-lg tabular-nums text-rating"><Star className="h-4 w-4 fill-current" aria-hidden="true" /> {movie.rating} / 10</span>}
            </div>
            <p className="max-w-prose whitespace-pre-line break-words text-pretty font-body text-body-md text-on-surface">{movie.review || "You haven't written a review yet."}</p>
          </article>
        </div>
        <aside className="flex flex-col gap-gutter-md rounded-md border border-outline bg-surface-card p-gutter-lg">
          <h2 className="font-headline text-headline-sm text-on-surface-card">Watch Information</h2>
          <dl className="flex flex-col divide-y divide-outline">
            {infoRows.map(([k, v]) => (
              <div key={k} className="flex items-center justify-between gap-2 py-gutter-sm first:pt-0 last:pb-0">
                <dt className="font-body text-body-sm text-on-surface-muted">{k}</dt>
                <dd className="text-right font-mono text-mono-md tabular-nums text-on-surface">{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>
    </div>
  );
}
