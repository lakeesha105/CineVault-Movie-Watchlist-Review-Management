// Display helpers shared by every page.

export const STATUS = {
  PLANNED: { label: "Planned", badge: "bg-info-container text-on-info-container", bar: "bg-info", icon: "clock" },
  WATCHING: { label: "Watching", badge: "bg-warning-container text-on-warning-container", bar: "bg-warning", icon: "play" },
  WATCHED: { label: "Watched", badge: "bg-success-container text-on-success-container", bar: "bg-success", icon: "check" },
};
export const STATUS_KEYS = Object.keys(STATUS);

/** 148 -> "2h 28m", 45 -> "45m", 120 -> "2h 00m", missing -> "—" */
export function formatDuration(minutes) {
  const total = Number(minutes);
  if (!Number.isFinite(total) || total <= 0) return "—";
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (h === 0) return `${m}m`;
  return `${h}h ${String(m).padStart(2, "0")}m`;
}

/** ISO string -> "Dec 12, 2026" (empty string when there is no date) */
export function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
}

/** "2024 · Sci-Fi" style line, skipping empty parts */
export const metaLine = (movie, parts = ["releaseYear", "genre"]) =>
  parts.map((key) => (key === "duration" ? (movie.duration ? formatDuration(movie.duration) : "") : movie[key])).filter(Boolean).join(" · ");

export const hasRating = (movie) => movie.rating !== null && movie.rating !== undefined && movie.rating !== "";

export const pluralize = (count, one, many = `${one}s`) => `${count} ${count === 1 ? one : many}`;
