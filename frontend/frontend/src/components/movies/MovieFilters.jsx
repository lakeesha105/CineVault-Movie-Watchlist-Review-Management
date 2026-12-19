import { RotateCcw, Search, X } from "lucide-react";
import { STATUS } from "../../utils/format";
import { hasActiveFilters } from "../../utils/filters";

const selectCls = "cv-input !w-auto !rounded !bg-surface !px-3 !py-2 !text-body-sm";

/** Search box + genre / year / status / rating filters + Clear Filters. Fully controlled by the page. */
export default function MovieFilters({ filters, onChange, onClear, options }) {
  const set = (name) => (e) => onChange({ ...filters, [name]: e.target.value });
  return (
    <section aria-label="Search and filter movies" className="flex flex-col gap-gutter-md rounded-md border border-outline bg-surface-secondary p-gutter-md lg:flex-row lg:items-center">
      <div className="relative min-w-0 flex-1">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-on-surface-muted" aria-hidden="true" />
        <input type="search" value={filters.q} onChange={set("q")} placeholder="Search by movie title..." aria-label="Search by movie title"
          className="cv-input !bg-surface !py-2 !pl-10 !pr-9" />
        {filters.q && (
          <button type="button" aria-label="Clear search" onClick={() => onChange({ ...filters, q: "" })} className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-on-surface-muted hover:text-on-surface">
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
      <div className="grid grid-cols-2 items-center gap-gutter-sm sm:grid-cols-4 lg:flex">
        <select aria-label="Filter by genre" value={filters.genre} onChange={set("genre")} className={selectCls}>
          <option value="">All Genres</option>
          {options.genres.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
        <select aria-label="Filter by release year" value={filters.year} onChange={set("year")} className={selectCls}>
          <option value="">All Years</option>
          {options.years.map((y) => <option key={y} value={y}>{y}</option>)}
        </select>
        <select aria-label="Filter by watch status" value={filters.status} onChange={set("status")} className={selectCls}>
          <option value="">All Statuses</option>
          {Object.entries(STATUS).map(([value, { label }]) => <option key={value} value={value}>{label}</option>)}
        </select>
        <select aria-label="Filter by minimum rating" value={filters.minRating} onChange={set("minRating")} className={selectCls}>
          <option value="">All Ratings</option>
          {[9, 8, 7, 6, 5].map((n) => <option key={n} value={n}>{n}+ Stars</option>)}
        </select>
        <button type="button" onClick={onClear} disabled={!hasActiveFilters(filters)}
          className="col-span-2 inline-flex items-center justify-center gap-1.5 rounded border border-outline bg-surface-card px-3 py-2 font-label text-label-md text-on-surface-muted transition-colors hover:bg-surface-elevated hover:text-on-surface sm:col-span-4 lg:col-span-1">
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Clear Filters
        </button>
      </div>
    </section>
  );
}
