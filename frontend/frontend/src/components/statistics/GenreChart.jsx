import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { percent } from "../../utils/stats";

export const CHART_COLORS = ["#E50914", "#38BDF8", "#FACC15", "#10B981", "#F59E0B", "#A78BFA", "#F472B6", "#94A3B8"];

/** Donut chart + legend. `data` = [{ name, value }] from the statistics endpoint. */
export default function GenreChart({ data, total }) {
  return (
    <div className="flex flex-col items-center gap-gutter-xl sm:flex-row">
      <div className="relative h-44 w-44 shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius="68%" outerRadius="100%" paddingAngle={data.length > 1 ? 2 : 0} stroke="none" isAnimationActive={false}>
              {data.map((d, i) => <Cell key={d.name} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
            </Pie>
            <Tooltip contentStyle={{ background: "#151D2B", border: "1px solid #2E3B52", borderRadius: 8, color: "#F9FAFB" }} itemStyle={{ color: "#F9FAFB" }} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-headline text-headline-md tabular-nums text-on-surface">{total}</span>
          <span className="font-label text-label-sm text-on-surface-muted">{total === 1 ? "Movie" : "Movies"}</span>
        </div>
      </div>
      <ul className="flex w-full flex-1 flex-col gap-2.5">
        {data.map((d, i) => (
          <li key={d.name} className="flex items-center justify-between gap-2 text-body-sm">
            <span className="flex min-w-0 items-center gap-2 text-on-surface"><span className="h-3 w-3 shrink-0 rounded-sm" style={{ background: CHART_COLORS[i % CHART_COLORS.length] }} /><span className="truncate">{d.name}</span></span>
            <span className="font-mono tabular-nums text-on-surface-muted">{d.value} ({Math.round(percent(d.value, total))}%)</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
