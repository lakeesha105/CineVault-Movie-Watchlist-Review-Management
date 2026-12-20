import { useMemo } from "react";
import { Link } from "react-router-dom";
import { BarChart3, CheckCircle2, Clock, Film, Star } from "lucide-react";
import { useMovies } from "../context/MoviesContext";
import useStatistics from "../hooks/useStatistics";
import useDocumentTitle from "../hooks/useDocumentTitle";
import StatCard from "../components/dashboard/StatCard";
import GenreChart from "../components/statistics/GenreChart";
import ViewingActivityChart from "../components/statistics/ViewingActivityChart";
import WatchStatusChart from "../components/statistics/WatchStatusChart";
import RatingChart from "../components/statistics/RatingChart";
import EmptyState from "../components/common/EmptyState";
import ErrorState from "../components/common/ErrorState";
import { BlockSkeleton, StatCardsSkeleton } from "../components/common/LoadingState";
import { formatDate, formatDuration, hasRating } from "../utils/format";
import { mostWatchedGenre, monthlyActivity, percent, ratingBands, recentlyWatched, topRated } from "../utils/stats";

const Card = ({ title, subtitle, badge, children, className = "" }) => (
  <article className={`flex flex-col gap-gutter-md rounded-md border border-outline bg-surface-card p-gutter-lg ${className}`}>
    <div className="flex items-start justify-between gap-2">
      <div><h2 className="font-headline text-headline-sm text-on-surface-card">{title}</h2>{subtitle && <p className="font-body text-body-sm text-on-surface-muted">{subtitle}</p>}</div>
      {badge && <span className="shrink-0 rounded bg-surface-secondary px-2.5 py-1 font-label text-label-sm text-on-surface-muted">{badge}</span>}
    </div>
    {children}
  </article>
);

export default function Statistics() {
  useDocumentTitle("Statistics");
  const { movies, loading, error, reload, version } = useMovies();
  const { stats, loading: statsLoading, error: statsError, retry } = useStatistics(version);

  const derived = useMemo(() => {
    const rated = movies.filter(hasRating);
    const counts = { PLANNED: 0, WATCHING: 0, WATCHED: 0 };
    movies.forEach((m) => { if (counts[m.status] !== undefined) counts[m.status] += 1; });
    return {
      ratedCount: rated.length, counts,
      bands: ratingBands(movies), activity: monthlyActivity(movies),
      top: topRated(movies, 3), recent: recentlyWatched(movies, 5), genre: mostWatchedGenre(movies),
    };
  }, [movies]);

  if (error || statsError) return <ErrorState message={error || statsError} onRetry={() => { reload(); retry(); }} title="Couldn't load statistics" />;
  if (loading || statsLoading || !stats) {
    return <><div className="border-b border-outline pb-gutter-lg"><h1 className="font-headline text-headline-lg text-on-surface">Your Cinematic Insights</h1></div><StatCardsSkeleton /><div className="grid gap-gutter-lg lg:grid-cols-2"><BlockSkeleton /><BlockSkeleton /></div></>;
  }
  if (!stats.totalMovies) return <EmptyState icon={BarChart3} title="No statistics yet" text="Add some movies and your viewing insights will appear here." actionLabel="Add Your First Movie" to="/movies/new" />;

  // Genre donut: the API's genreDistribution, largest first; anything past 7 genres is grouped as "Other".
  const sorted = Object.entries(stats.genreDistribution).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value || a.name.localeCompare(b.name));
  const genreData = sorted.length > 8 ? [...sorted.slice(0, 7), { name: "Other", value: sorted.slice(7).reduce((s, g) => s + g.value, 0) }] : sorted;
  const { counts, activity } = derived;
  const activityTotal = activity.reduce((s, a) => s + a.count, 0);

  return (
    <div className="flex flex-col gap-section">
      <section className="border-b border-outline pb-gutter-lg">
        <h1 className="font-headline text-headline-lg text-on-surface">Your Cinematic Insights</h1>
        <p className="mt-1 font-body text-body-md text-on-surface-muted">Discover your movie habits and viewing preferences.</p>
      </section>

      <section className="grid grid-cols-1 items-stretch gap-gutter-md sm:grid-cols-2 lg:gap-gutter-lg xl:grid-cols-4">
        <StatCard label="Total Movies" value={stats.totalMovies} note={`${stats.plannedMovies} Planned · ${stats.currentlyWatching} Watching · ${stats.watchedMovies} Watched`} icon={Film} />
        <StatCard label="Total Watched" value={stats.watchedMovies} note={`${percent(stats.watchedMovies, stats.totalMovies)}% completion rate`} icon={CheckCircle2} iconClass="bg-success-container text-on-success-container" />
        <StatCard label="Average Rating" value={stats.averageRating || "—"} unit={stats.averageRating ? "/ 10" : ""} note={derived.ratedCount ? `Calculated from ${derived.ratedCount} rated ${derived.ratedCount === 1 ? "film" : "films"}` : "No rated films yet"} icon={Star} iconClass="bg-surface-elevated text-rating" />
        <StatCard label="Total Watch Time" value={formatDuration(stats.totalWatchTime)} note={`${stats.totalWatchTime.toLocaleString()} minutes completed`} icon={Clock} iconClass="bg-info-container text-on-info-container" />
      </section>

      <section className="grid grid-cols-1 items-stretch gap-gutter-lg lg:grid-cols-2">
        <Card title="Genre Distribution" subtitle={`Share of collection across ${stats.totalMovies} ${stats.totalMovies === 1 ? "movie" : "movies"}`} badge={`Top: ${sorted[0].name}`}>
          <GenreChart data={genreData} total={stats.totalMovies} />
        </Card>
        <Card title="Viewing Activity" subtitle="Completed movies by month (last 6 months)" badge={`${activityTotal} completed`}>
          <ViewingActivityChart data={activity} />
          {!activityTotal && <p className="text-center font-body text-body-sm text-on-surface-muted">No completed movies in this period yet.</p>}
        </Card>
      </section>

      <section className="grid grid-cols-1 items-stretch gap-gutter-lg lg:grid-cols-3">
        <Card title="Watch Status"><WatchStatusChart counts={counts} total={stats.totalMovies} /></Card>
        <Card title="Rating Distribution" subtitle={derived.ratedCount ? `${derived.ratedCount} rated` : "No ratings yet"}><RatingChart bands={derived.bands} /></Card>
        <Card title="Highlights">
          <dl className="flex flex-col divide-y divide-outline">
            <div className="flex items-center justify-between gap-2 pb-gutter-sm"><dt className="text-body-sm text-on-surface-muted">Most Watched Genre</dt><dd className="text-right font-label text-label-md text-on-surface">{derived.genre ? `${derived.genre.genre} (${derived.genre.count} ${derived.genre.count === 1 ? "film" : "films"})` : "No watched movies yet"}</dd></div>
            <div className="flex items-center justify-between gap-2 py-gutter-sm last:pb-0"><dt className="text-body-sm text-on-surface-muted">Highest Rated</dt><dd className="text-right font-label text-label-md">{derived.top[0] ? <Link to={`/movies/${derived.top[0].id}`} className="text-rating hover:underline">{derived.top[0].title} ({derived.top[0].rating})</Link> : <span className="text-on-surface">No ratings yet</span>}</dd></div>
            <div className="flex items-center justify-between gap-2 py-gutter-sm last:pb-0"><dt className="text-body-sm text-on-surface-muted">Latest Completion</dt><dd className="text-right font-label text-label-md text-on-surface">{derived.recent[0] ? `${derived.recent[0].title} · ${formatDate(derived.recent[0].watchedDate)}` : "Nothing completed yet"}</dd></div>
          </dl>
        </Card>
      </section>

      <section className="grid grid-cols-1 items-stretch gap-gutter-lg lg:grid-cols-2">
        <Card title="Highest-Rated Movies">
          {derived.top.length ? (
            <ol className="flex flex-col divide-y divide-outline">
              {derived.top.map((m, i) => (
                <li key={m.id} className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
                  <Link to={`/movies/${m.id}`} className="flex min-w-0 items-center gap-3 text-on-surface hover:text-on-primary-container"><span className="w-5 font-mono text-label-md tabular-nums text-on-surface-muted">{i + 1}</span><span className="truncate font-title text-title-md">{m.title}</span></Link>
                  <span className="inline-flex shrink-0 items-center gap-1 font-mono text-label-md tabular-nums text-rating"><Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />{m.rating}</span>
                </li>
              ))}
            </ol>
          ) : <p className="font-body text-body-sm text-on-surface-muted">Rate a movie to see your top picks here.</p>}
        </Card>
        <Card title="Recent Viewing Activity">
          {derived.recent.length ? (
            <ul className="flex flex-col divide-y divide-outline">
              {derived.recent.map((m) => (
                <li key={m.id} className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
                  <Link to={`/movies/${m.id}`} className="truncate font-title text-title-md text-on-surface hover:text-on-primary-container">{m.title}</Link>
                  <span className="shrink-0 font-mono text-label-sm tabular-nums text-on-surface-muted">{formatDate(m.watchedDate)}</span>
                </li>
              ))}
            </ul>
          ) : <p className="font-body text-body-sm text-on-surface-muted">Movies you mark as Watched will be listed here.</p>}
        </Card>
      </section>
    </div>
  );
}
