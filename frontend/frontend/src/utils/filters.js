
import { hasRating } from "./format";

export const EMPTY_FILTERS = {
  q: "",
  genre: "",
  year: "",
  status: "",
  minRating: "",
};

export const hasActiveFilters = (f) =>
  Object.values(f).some((v) => v !== "");

/** Split comma-separated genres into individual genre names. */
function getMovieGenres(genre) {
  if (!genre) return [];

  return genre
    .split(",")
    .map((g) => g.trim())
    .filter(Boolean);
}

/** Filter movies by individual genres and other criteria. */
export function applyFilters(movies, f) {
  const q = f.q.trim().toLowerCase();

  return movies.filter((m) => {
    if (q && !m.title.toLowerCase().includes(q)) return false;

    if (f.genre) {
      const movieGenres = getMovieGenres(m.genre);
      const matchesGenre = movieGenres.some(
        (g) => g.toLowerCase() === f.genre.toLowerCase()
      );

      if (!matchesGenre) return false;
    }

    if (f.year && String(m.releaseYear) !== String(f.year))
      return false;

    if (f.status && m.status !== f.status)
      return false;

    if (
      f.minRating &&
      !(hasRating(m) && m.rating >= Number(f.minRating))
    )
      return false;

    return true;
  });
}

/** Build unique individual genre options from all movies. */
export function filterOptions(movies) {
  const genres = [
    ...new Set(
      movies.flatMap((m) => getMovieGenres(m.genre))
    ),
  ].sort((a, b) => a.localeCompare(b));

  const years = [
    ...new Set(
      movies.map((m) => m.releaseYear).filter(Boolean)
    ),
  ].sort((a, b) => b - a);

  return { genres, years };
}

export const SORTS = {
  added: {
    label: "Recently Added",
    fn: (a, b) =>
      String(b.addedDate).localeCompare(String(a.addedDate)),
  },
  rating: {
    label: "Highest Rated",
    fn: (a, b) =>
      (hasRating(b) ? b.rating : -1) -
      (hasRating(a) ? a.rating : -1),
  },
  year: {
    label: "Newest Release",
    fn: (a, b) =>
      (b.releaseYear || 0) - (a.releaseYear || 0),
  },
  title: {
    label: "Title A-Z",
    fn: (a, b) => a.title.localeCompare(b.title),
  },
};
