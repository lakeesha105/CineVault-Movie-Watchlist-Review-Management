import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import * as movieService from "../services/movieService";

const MoviesContext = createContext(null);

/**
 * Loads GET /api/movies once and shares it with every page, so moving between
 * pages does not re-download the collection. Every create / update / delete goes
 * to the real backend first; the local list is then updated from the server's reply.
 * `version` goes up after each change so statistics can be fetched again.
 */
export function MoviesProvider({ children }) {
  const [state, setState] = useState({ movies: [], loading: true, error: "" });
  const [version, setVersion] = useState(0);

  const load = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: "" }));
    try {
      const movies = await movieService.getMovies();
      setState({ movies, loading: false, error: "" });
    } catch (error) {
      setState((s) => ({ ...s, loading: false, error: error.message }));
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const bump = () => setVersion((v) => v + 1);

  const create = useCallback(async (payload) => {
    const res = await movieService.createMovie(payload);
    setState((s) => ({ ...s, movies: [...s.movies, res.data] }));
    bump();
    return res;
  }, []);

  const update = useCallback(async (id, changes) => {
    const res = await movieService.updateMovie(id, changes);
    setState((s) => ({ ...s, movies: s.movies.map((m) => (m.id === id ? res.data : m)) }));
    bump();
    return res;
  }, []);

  const remove = useCallback(async (id) => {
    const res = await movieService.deleteMovie(id);
    setState((s) => ({ ...s, movies: s.movies.filter((m) => m.id !== id) }));
    bump();
    return res;
  }, []);

  const value = useMemo(
    () => ({ ...state, version, reload: load, create, update, remove }),
    [state, version, load, create, update, remove]
  );

  return <MoviesContext.Provider value={value}>{children}</MoviesContext.Provider>;
}

export const useMovies = () => {
  const ctx = useContext(MoviesContext);
  if (!ctx) throw new Error("useMovies must be used inside <MoviesProvider>");
  return ctx;
};
