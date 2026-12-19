// Calculations for the Statistics page. Everything is derived from the real movie
// records returned by GET /api/movies; nothing here is made up.
import { hasRating } from "./format";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Count of rated movies in each rating band (ratings are whole numbers 1-10). */
export function ratingBands(movies) {
  const bands = [
    { key: "9–10", min: 9, max: 10, count: 0 },
    { key: "7–8", min: 7, max: 8, count: 0 },
    { key: "5–6", min: 5, max: 6, count: 0 },
    { key: "1–4", min: 1, max: 4, count: 0 },
  ];
  movies.filter(hasRating).forEach((m) => {
    const band = bands.find((b) => m.rating >= b.min && m.rating <= b.max);
    if (band) band.count += 1;
  });
  return bands;
}

/** Watched movies per month for the last `months` months, using each movie's watchedDate. */
export function monthlyActivity(movies, months = 6, now = new Date()) {
  const slots = [];
  for (let i = months - 1; i >= 0; i -= 1) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    slots.push({ year: d.getFullYear(), month: d.getMonth(), label: MONTHS[d.getMonth()], count: 0 });
  }
  movies.filter((m) => m.status === "WATCHED" && m.watchedDate).forEach((m) => {
    const d = new Date(m.watchedDate);
    const slot = slots.find((s) => s.year === d.getFullYear() && s.month === d.getMonth());
    if (slot) slot.count += 1;
  });
  return slots;
}

/** Highest-rated movies first (ties: most recently added first). */
export const topRated = (movies, limit = 3) =>
  movies
    .filter(hasRating)
    .sort((a, b) => b.rating - a.rating || String(b.addedDate).localeCompare(String(a.addedDate)))
    .slice(0, limit);

/** Genre with the most WATCHED movies, e.g. { genre: "Sci-Fi", count: 3 } or null. */
export function mostWatchedGenre(movies) {
  const counts = {};
  movies.filter((m) => m.status === "WATCHED" && m.genre).forEach((m) => { counts[m.genre] = (counts[m.genre] || 0) + 1; });
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0];
  return top ? { genre: top[0], count: top[1] } : null;
}

/** Most recently completed movies. */
export const recentlyWatched = (movies, limit = 5) =>
  movies
    .filter((m) => m.status === "WATCHED" && m.watchedDate)
    .sort((a, b) => String(b.watchedDate).localeCompare(String(a.watchedDate)))
    .slice(0, limit);

export const percent = (part, total) => (total > 0 ? Math.round((part / total) * 1000) / 10 : 0);
