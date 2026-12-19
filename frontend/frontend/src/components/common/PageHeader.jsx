import { Link } from "react-router-dom";
import { Plus } from "lucide-react";

export const CountBadge = ({ children }) => (
  <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-outline bg-surface-card px-2.5 py-0.5 font-mono text-label-md tabular-nums text-on-surface">{children}</span>
);

export const AddMovieButton = ({ className = "" }) => (
  <Link to="/movies/new" className={`inline-flex items-center justify-center gap-gutter-sm rounded bg-primary px-gutter-md py-2.5 font-label text-label-lg text-on-primary transition-colors duration-state-change hover:bg-primary-hover ${className}`}>
    <Plus className="h-4 w-4" aria-hidden="true" /> Add Movie
  </Link>
);

/** Title + optional count badge + subtitle on the left, optional action on the right. */
export default function PageHeader({ title, subtitle, count, icon, action, divider = true }) {
  return (
    <section className={`flex flex-col justify-between gap-gutter-md sm:flex-row sm:items-end ${divider ? "border-b border-outline pb-gutter-lg" : ""}`}>
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex flex-wrap items-center gap-3">
          {icon}
          <h1 className="font-headline text-headline-lg text-on-surface">{title}</h1>
          {count && <CountBadge>{count}</CountBadge>}
        </div>
        {subtitle && <p className="font-body text-body-md text-on-surface-muted">{subtitle}</p>}
      </div>
      {action}
    </section>
  );
}

export const SectionHeading = ({ title, linkTo, linkLabel, icon, count }) => (
  <div className="flex items-center justify-between gap-gutter-md">
    <div className="flex items-center gap-2.5">
      {icon}
      <h2 className="font-headline text-headline-md text-on-surface">{title}</h2>
      {count !== undefined && <span className="rounded-full bg-surface-card px-2 py-0.5 font-mono text-label-sm tabular-nums text-on-surface-muted">{count}</span>}
    </div>
    {linkTo && (
      <Link to={linkTo} className="inline-flex items-center gap-1 font-label text-label-md text-on-surface-muted transition-colors duration-state-change hover:text-on-surface">
        {linkLabel}
      </Link>
    )}
  </div>
);
