import { STATUS } from "../../utils/format";
import { percent } from "../../utils/stats";

/** Horizontal progress bars for Watched / Planned / Watching. `counts` = { WATCHED, PLANNED, WATCHING }. */
export default function WatchStatusChart({ counts, total }) {
  return (
    <div className="flex flex-col gap-gutter-md">
      {["WATCHED", "PLANNED", "WATCHING"].map((key) => {
        const pct = percent(counts[key], total);
        return (
          <div key={key} className="flex flex-col gap-1.5">
            <div className="flex justify-between text-body-sm">
              <span className="font-medium text-on-surface">{STATUS[key].label}</span>
              <span className="font-mono tabular-nums text-on-surface-muted">{counts[key]} ({pct}%)</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-surface-secondary" role="progressbar" aria-label={STATUS[key].label} aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
              <div className={`h-full rounded-full ${STATUS[key].bar}`} style={{ width: `${pct}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
