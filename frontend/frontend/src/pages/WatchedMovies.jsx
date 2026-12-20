import { CheckCircle2 } from "lucide-react";
import { useMovies } from "../context/MoviesContext";
import useDocumentTitle from "../hooks/useDocumentTitle";
import WatchedCard from "../components/movies/WatchedCard";
import EmptyState from "../components/common/EmptyState";
import ErrorState from "../components/common/ErrorState";
import PageHeader from "../components/common/PageHeader";
import { BlockSkeleton } from "../components/common/LoadingState";

// Newest completion first; movies without a date go last.
const byWatchedDate = (a, b) => String(b.watchedDate || "").localeCompare(String(a.watchedDate || ""));

export default function WatchedMovies() {
  useDocumentTitle("Watched Movies");
  const { movies, loading, error, reload } = useMovies();
  const watched = movies.filter((m) => m.status === "WATCHED").sort(byWatchedDate);

  return (
    <>
      <PageHeader title="Movies I've Watched" subtitle="Your completed cinematic experiences." count={loading ? undefined : `${watched.length} watched`} />
      {error ? <ErrorState message={error} onRetry={reload} title="Couldn't load your movies" />
        : loading ? <div className="grid gap-gutter-lg md:grid-cols-2">{[0, 1, 2, 3].map((i) => <BlockSkeleton key={i} className="h-56" />)}</div>
        : !watched.length ? <EmptyState icon={CheckCircle2} title="No watched movies yet" text="When you mark a movie as Watched it lands here with your rating and review." actionLabel="Open Watchlist" to="/watchlist" />
        : <section className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2">{watched.map((m) => <WatchedCard key={m.id} movie={m} />)}</section>}
    </>
  );
}
