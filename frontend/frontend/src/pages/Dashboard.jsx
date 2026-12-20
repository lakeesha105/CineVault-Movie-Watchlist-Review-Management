import { Link } from "react-router-dom";
import { Bookmark, CheckCircle2, Clapperboard, Film, Play, Star } from "lucide-react";
import { useMovies } from "../context/MoviesContext";
import useStatistics from "../hooks/useStatistics";
import useDocumentTitle from "../hooks/useDocumentTitle";
import StatCard from "../components/dashboard/StatCard";
import MovieCard from "../components/movies/MovieCard";
import MovieGrid from "../components/movies/MovieGrid";
import WatchingCard from "../components/movies/WatchingCard";
import EmptyState from "../components/common/EmptyState";
import ErrorState from "../components/common/ErrorState";
import { AddMovieButton, SectionHeading } from "../components/common/PageHeader";
import { CardRowSkeleton, PosterGridSkeleton, StatCardsSkeleton } from "../components/common/LoadingState";
import { formatDuration } from "../utils/format";

export default function Dashboard() {
  useDocumentTitle("Dashboard");
  const { movies, loading, error, reload, version } = useMovies();
  const { stats, loading: statsLoading, error: statsError, retry } = useStatistics(version);

  const watching = movies.filter((m) => m.status === "WATCHING");
  const recent = [...movies].sort((a, b) => String(b.addedDate).localeCompare(String(a.addedDate))).slice(0, 5);

  return (
    <div className="flex flex-col gap-section">
      <section className="flex flex-col justify-between gap-gutter-md border-b border-outline pb-gutter-lg sm:flex-row sm:items-end">
        <div className="flex flex-col gap-1.5">
          <h1 className="font-display text-display-lg-mobile text-balance text-on-surface lg:text-display-lg">Welcome back, Movie Lover!</h1>
          <p className="font-body text-body-lg text-on-surface-muted">Your cinematic journey, all in one place.</p>
        </div>
        <AddMovieButton className="self-start px-gutter-lg !py-3 sm:self-auto" />
      </section>

      {statsError ? <ErrorState message={statsError} onRetry={retry} title="Couldn't load your statistics" />
        : statsLoading || !stats ? <StatCardsSkeleton /> : (
          <section aria-label="Collection summary" className="grid grid-cols-1 items-stretch gap-gutter-md sm:grid-cols-2 lg:gap-gutter-lg xl:grid-cols-4">
            <StatCard label="Total Movies" value={stats.totalMovies} note="In your personal vault" icon={Film} />
            <StatCard label="Watched Movies" value={stats.watchedMovies} note={`${formatDuration(stats.totalWatchTime)} total watch time`} icon={CheckCircle2} iconClass="bg-success-container text-on-success-container" />
            <StatCard label="Currently Watching" value={stats.currentlyWatching} note="In active rotation" icon={Play} iconClass="bg-warning-container text-on-warning-container" />
            <StatCard label="Average Rating" value={stats.averageRating || "—"} unit={stats.averageRating ? "/ 10" : ""} note={stats.averageRating ? "Across rated films" : "Rate a movie to see this"} icon={Star} iconClass="bg-surface-elevated text-rating" />
          </section>
        )}

      {error ? <ErrorState message={error} onRetry={reload} title="Couldn't load your movies" /> : (
        <>
          <section className="flex flex-col gap-gutter-md">
            <SectionHeading title="Continue Watching" linkTo="/watchlist" linkLabel="View Watchlist →" />
            {loading ? <CardRowSkeleton /> : watching.length ? (
              <div className="grid grid-cols-1 items-stretch gap-gutter-md md:grid-cols-3 lg:gap-gutter-lg">
                {watching.slice(0, 3).map((m) => <WatchingCard key={m.id} movie={m} />)}
              </div>
            ) : (
              <EmptyState icon={Play} title="Nothing in progress" text="Start a movie from your watchlist and it will show up here." actionLabel="Open Watchlist" to="/watchlist" />
            )}
          </section>

          <section className="flex flex-col gap-gutter-md">
            <SectionHeading title="Recently Added" linkTo="/movies" linkLabel="Browse All Movies →" />
            {loading ? <PosterGridSkeleton count={5} /> : recent.length ? (
              <MovieGrid>{recent.map((m) => <MovieCard key={m.id} movie={m} variant="simple" />)}</MovieGrid>
            ) : (
              <EmptyState icon={Clapperboard} title="Your vault is empty" text="Add your first movie to start building your personal cinema archive." actionLabel="Add Your First Movie" to="/movies/new" />
            )}
          </section>

          <nav aria-label="Quick navigation" className="grid grid-cols-1 gap-gutter-md sm:grid-cols-3">
            {[["/movies", Film, "All Movies", "Search and filter every film"], ["/favorites", Bookmark, "Favorites", "Your all-time picks"], ["/statistics", Star, "Statistics", "Explore your viewing habits"]].map(([to, Icon, title, text]) => (
              <Link key={to} to={to} className="flex items-center gap-3 rounded-md border border-outline bg-surface-secondary p-gutter-md transition-colors duration-state-change hover:border-outline-strong hover:bg-surface-card">
                <span className="flex h-9 w-9 items-center justify-center rounded bg-surface-elevated text-primary"><Icon className="h-4 w-4" aria-hidden="true" /></span>
                <span><span className="block font-title text-title-md text-on-surface">{title}</span><span className="block text-body-sm text-on-surface-muted">{text}</span></span>
              </Link>
            ))}
          </nav>
        </>
      )}
    </div>
  );
}
