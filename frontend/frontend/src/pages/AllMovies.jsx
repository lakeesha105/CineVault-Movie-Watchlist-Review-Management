import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Film, SearchX } from "lucide-react";
import { useMovies } from "../context/MoviesContext";
import useDocumentTitle from "../hooks/useDocumentTitle";
import MovieFilters from "../components/movies/MovieFilters";
import MovieGrid from "../components/movies/MovieGrid";
import MovieCard from "../components/movies/MovieCard";
import EmptyState from "../components/common/EmptyState";
import ErrorState from "../components/common/ErrorState";
import PageHeader, { AddMovieButton } from "../components/common/PageHeader";
import { PosterGridSkeleton } from "../components/common/LoadingState";
import { EMPTY_FILTERS, SORTS, applyFilters, filterOptions, hasActiveFilters } from "../utils/filters";
import { pluralize } from "../utils/format";

export default function AllMovies() {
  useDocumentTitle("All Movies");
  const { movies, loading, error, reload } = useMovies();
  const [params, setParams] = useSearchParams();
  const urlQuery = params.get("q") || "";
  const [filters, setFilters] = useState({ ...EMPTY_FILTERS, q: urlQuery });
  const [sort, setSort] = useState("added");

  // The top-bar search sends people here with ?q=title; keep the search box in step with it.
  useEffect(() => { setFilters((f) => (f.q === urlQuery ? f : { ...f, q: urlQuery })); }, [urlQuery]);

  const change = (next) => {
    setFilters(next);
    if (next.q !== urlQuery) setParams(next.q ? { q: next.q } : {}, { replace: true });
  };
  const clear = () => { setFilters(EMPTY_FILTERS); setParams({}, { replace: true }); };

  const options = useMemo(() => filterOptions(movies), [movies]);
  const visible = useMemo(() => applyFilters(movies, filters).sort(SORTS[sort].fn), [movies, filters, sort]);
  const active = hasActiveFilters(filters);

  return (
    <>
      <PageHeader title="Explore Your Collection" subtitle="Every movie in your personal cinematic universe." count={loading ? undefined : pluralize(movies.length, "movie")} divider={false}
        action={
          <div className="flex flex-wrap items-center gap-gutter-sm self-start sm:self-auto">
            <select aria-label="Sort movies" value={sort} onChange={(e) => setSort(e.target.value)} className="cv-input !w-auto !py-2.5 !text-body-sm">
              {Object.entries(SORTS).map(([k, s]) => <option key={k} value={k}>Sort: {s.label}</option>)}
            </select>
            <AddMovieButton />
          </div>
        } />
      <MovieFilters filters={filters} onChange={change} onClear={clear} options={options} />

      {error ? <ErrorState message={error} onRetry={reload} title="Couldn't load your movies" />
        : loading ? <PosterGridSkeleton />
        : !movies.length ? <EmptyState icon={Film} title="Your collection is empty" text="Add your first movie to get started." actionLabel="Add Your First Movie" to="/movies/new" />
        : !visible.length ? <EmptyState icon={SearchX} title="No movies match your search" text="Try a different title or loosen the filters." actionLabel="Clear Filters" onAction={clear} />
        : (
          <>
            {active && <p className="font-body text-body-sm text-on-surface-muted" role="status">Showing {visible.length} of {pluralize(movies.length, "movie")}</p>}
            <MovieGrid>{visible.map((m) => <MovieCard key={m.id} movie={m} variant="library" />)}</MovieGrid>
          </>
        )}
    </>
  );
}
