import { Heart } from "lucide-react";
import { useMovies } from "../context/MoviesContext";
import useDocumentTitle from "../hooks/useDocumentTitle";
import MovieCard from "../components/movies/MovieCard";
import MovieGrid from "../components/movies/MovieGrid";
import EmptyState from "../components/common/EmptyState";
import ErrorState from "../components/common/ErrorState";
import PageHeader from "../components/common/PageHeader";
import { PosterGridSkeleton } from "../components/common/LoadingState";
import { pluralize } from "../utils/format";

export default function Favorites() {
  useDocumentTitle("Favorites");
  const { movies, loading, error, reload } = useMovies();
  const favorites = movies.filter((m) => m.isFavorite);

  return (
    <>
      <PageHeader title="My All-Time Favorites" subtitle="The movies that deserve a special place." count={loading ? undefined : pluralize(favorites.length, "favorite")}
        icon={<span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary-container text-on-primary-container"><Heart className="h-5 w-5 fill-current" aria-hidden="true" /></span>} />
      {error ? <ErrorState message={error} onRetry={reload} title="Couldn't load your favorites" />
        : loading ? <PosterGridSkeleton count={5} />
        : !favorites.length ? <EmptyState icon={Heart} title="No favorites yet" text="Tap the heart on any movie to add it to your all-time favorites." actionLabel="Browse All Movies" to="/movies" />
        : <MovieGrid>{favorites.map((m) => <MovieCard key={m.id} movie={m} variant="favorite" />)}</MovieGrid>}
    </>
  );
}
