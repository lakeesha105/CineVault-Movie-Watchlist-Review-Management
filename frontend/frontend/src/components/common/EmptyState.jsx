import { Link } from "react-router-dom";

/** Clean icon + explanation + one clear next action (design system: Empty & error states). */
export default function EmptyState({ icon: Icon, title, text, actionLabel, to, onAction }) {
  const cls = "mt-1 inline-flex items-center justify-center gap-2 rounded bg-primary px-gutter-md py-2.5 font-label text-label-lg text-on-primary transition-colors duration-state-change hover:bg-primary-hover";
  return (
    <div className="flex flex-col items-center gap-3 rounded-md border border-dashed border-outline bg-surface-secondary px-gutter-lg py-section text-center">
      {Icon && <span className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-card text-on-surface-muted"><Icon className="h-6 w-6" aria-hidden="true" /></span>}
      <h2 className="font-headline text-headline-sm text-on-surface">{title}</h2>
      {text && <p className="max-w-md font-body text-body-md text-on-surface-muted">{text}</p>}
      {actionLabel && (to
        ? <Link to={to} className={cls}>{actionLabel}</Link>
        : <button type="button" onClick={onAction} className={cls}>{actionLabel}</button>)}
    </div>
  );
}
