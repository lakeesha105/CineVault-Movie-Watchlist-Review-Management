import { Bookmark, Clock, Play } from "lucide-react";
import { useMovies } from "../context/MoviesContext";
import useDocumentTitle from "../hooks/useDocumentTitle";
import MovieCard from "../components/movies/MovieCard";
import MovieGrid from "../components/movies/MovieGrid";
import WatchingCard from "../components/movies/WatchingCard";
import EmptyState from "../components/common/EmptyState";
import ErrorState from "../components/common/ErrorState";
import PageHeader, { SectionHeading } from "../components/common/PageHeader";
import { CardRowSkeleton, PosterGridSkeleton } from "../components/common/LoadingState";
import { pluralize } from "../utils/format";

const byNewest = (a, b) => String(b.addedDate).localeCompare(String(a.addedDate));

export default function Watchlist() {
  useDocumentTitle("Watchlist");
  const { movies, loading, error, reload } = useMovies();
  const planned = movies.filter((m) => m.status === "PLANNED").sort(byNewest);
  const watching = movies.filter((m) => m.status === "WATCHING").sort(byNewest);
  const icon = (Icon, cls) => <span className={`inline-flex h-8 w-8 items-center justify-center rounded ${cls}`}><Icon className="h-4 w-4" aria-hidden="true" /></span>;

  return (
    <div className="flex flex-col gap-section">
      <PageHeader title="My Watchlist" subtitle="Your next cinematic adventures are waiting." count={loading ? undefined : pluralize(planned.length + watching.length, "movie")} />
      {error ? <ErrorState message={error} onRetry={reload} title="Couldn't load your watchlist" />
        : loading ? <><PosterGridSkeleton count={5} /><CardRowSkeleton /></>
        : !planned.length && !watching.length ? <EmptyState icon={Bookmark} title="Your watchlist is empty" text="Add a movie as Planned or Watching and it will appear here." actionLabel="Add Movie" to="/movies/new" />
        : (
          <>
            <section className="flex flex-col gap-gutter-md">
              <SectionHeading title="Planned to Watch" count={planned.length} icon={icon(Clock, "bg-info-container text-on-info-container")} />
              {planned.length
                ? <MovieGrid>{planned.map((m) => <MovieCard key={m.id} movie={m} variant="planned" />)}</MovieGrid>
                : <EmptyState icon={Clock} title="Nothing planned" text="Movies you plan to watch will be listed here." actionLabel="Add Movie" to="/movies/new" />}
            </section>
            <section className="flex flex-col gap-gutter-md">
              <SectionHeading title="Currently Watching" count={watching.length} icon={icon(Play, "bg-warning-container text-on-warning-container")} />
              {watching.length
                ? <div className="grid grid-cols-1 items-stretch gap-gutter-md md:grid-cols-2 lg:gap-gutter-lg xl:grid-cols-3">{watching.map((m) => <WatchingCard key={m.id} movie={m} variant="full" />)}</div>
                : <EmptyState icon={Play} title="Nothing in progress" text="Press Start Watching on a planned movie to move it here." />}
            </section>
          </>
        )}
    </div>
  );
}
