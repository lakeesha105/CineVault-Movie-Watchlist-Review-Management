export default function StatCard({ label, value, unit, note, icon: Icon, iconClass = "bg-surface-elevated text-primary" }) {
  return (
    <article className="flex h-full flex-col justify-between gap-gutter-md rounded-md border border-outline bg-surface-card p-gutter-lg">
      <header className="flex items-center justify-between">
        <h2 className="font-label text-label-md text-on-surface-muted">{label}</h2>
        <span className={`inline-flex h-9 w-9 items-center justify-center rounded ${iconClass}`}><Icon className="h-4 w-4" aria-hidden="true" /></span>
      </header>
      <div>
        <p className="font-headline text-headline-lg tabular-nums text-on-surface-card">
          {value}{unit && <span className="ml-1 font-body text-body-md font-normal text-on-surface-muted">{unit}</span>}
        </p>
        {note && <p className="mt-1 font-body text-body-sm text-on-surface-muted">{note}</p>}
      </div>
    </article>
  );
}
