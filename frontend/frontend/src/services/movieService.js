import { api } from "./api";

// Thin wrappers around the existing backend endpoints. No endpoint is changed or invented.

/** GET /api/movies  -> array of movies (optional query: search, genre, year, status, rating) */
export const getMovies = (params = {}) => {
  // The backend treats rating="" as rating 0, so empty filters are never sent.
  const clean = Object.fromEntries(Object.entries(params).filter(([, v]) => v !== "" && v != null));
  return api.get("/movies", { params: clean }).then((body) => body.data);
};

/** GET /api/movies/:id -> one movie (rejects with status 404 when it does not exist) */
export const getMovie = (id) => api.get(`/movies/${encodeURIComponent(id)}`).then((body) => body.data);

/** POST /api/movies -> { success, message, data: createdMovie } */
export const createMovie = (movie) => api.post("/movies", movie);

/** PUT /api/movies/:id -> { success, message, data: updatedMovie } */
export const updateMovie = (id, changes) => api.put(`/movies/${encodeURIComponent(id)}`, changes);

/** DELETE /api/movies/:id -> { success, message, data: deletedMovie } */
export const deleteMovie = (id) => api.delete(`/movies/${encodeURIComponent(id)}`);

/** GET /api/statistics -> totals, averageRating, totalWatchTime, genreDistribution */
export const getStatistics = () => api.get("/statistics").then((body) => body.data);

// Small helpers that use the existing PUT endpoint (only the changed field is sent).
export const setFavorite = (id, isFavorite) => updateMovie(id, { isFavorite });
export const setStatus = (id, status) => updateMovie(id, { status });
