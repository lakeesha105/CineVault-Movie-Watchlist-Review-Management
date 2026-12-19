import { Bar, BarChart, Cell, LabelList, ResponsiveContainer, XAxis, YAxis } from "recharts";

const SHADES = ["#FACC15", "#FACC15CC", "#FACC1599", "#475569"];

/** Horizontal bars per rating band. `bands` = [{ key, count }] from ratingBands(). */
export default function RatingChart({ bands }) {
  return (
    <div className="h-48 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={bands} layout="vertical" margin={{ top: 0, right: 28, left: 0, bottom: 0 }}>
          <XAxis type="number" hide allowDecimals={false} domain={[0, (max) => Math.max(max, 1)]} />
          <YAxis type="category" dataKey="key" width={44} tickLine={false} axisLine={false} tick={{ fill: "#FACC15", fontSize: 12, fontFamily: "JetBrains Mono" }} />
          <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={12} background={{ fill: "#151D2B", radius: 6 }} isAnimationActive={false}>
            {bands.map((b, i) => <Cell key={b.key} fill={SHADES[i]} />)}
            <LabelList dataKey="count" position="right" fill="#9CA3AF" fontSize={12} fontFamily="JetBrains Mono" />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
