import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

/** Completed movies per month. `data` = [{ label, count }] built from real watchedDate values. */
export default function ViewingActivityChart({ data }) {
  return (
    <div className="h-52 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 16, right: 8, left: -24, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="#2E3B52" />
          <XAxis dataKey="label" tickLine={false} axisLine={{ stroke: "#2E3B52" }} tick={{ fill: "#9CA3AF", fontSize: 12, fontFamily: "JetBrains Mono" }} />
          <YAxis allowDecimals={false} tickLine={false} axisLine={false} tick={{ fill: "#9CA3AF", fontSize: 12, fontFamily: "JetBrains Mono" }} />
          <Tooltip cursor={{ fill: "rgba(255,255,255,0.05)" }} contentStyle={{ background: "#151D2B", border: "1px solid #2E3B52", borderRadius: 8, color: "#F9FAFB" }} formatter={(v) => [v, "Watched"]} />
          <Bar dataKey="count" fill="#E50914" radius={[4, 4, 0, 0]} maxBarSize={36} isAnimationActive={false} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
