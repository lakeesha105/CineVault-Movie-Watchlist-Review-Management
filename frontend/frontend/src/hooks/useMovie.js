import { useCallback, useEffect, useState } from "react";
import { getMovie } from "../services/movieService";

/** Loads ONE movie with GET /api/movies/:id (used by Details and Edit pages). */
export default function useMovie(id) {
  const [state, setState] = useState({ movie: null, loading: true, error: "", notFound: false });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true; // ignore a late reply if the id changed or the page closed
    setState({ movie: null, loading: true, error: "", notFound: false });
    getMovie(id).then(
      (movie) => active && setState({ movie, loading: false, error: "", notFound: false }),
      (error) => active && setState({ movie: null, loading: false, error: error.message, notFound: error.status === 404 })
    );
    return () => { active = false; };
  }, [id, attempt]);

  const setMovie = useCallback((movie) => setState((s) => ({ ...s, movie })), []);
  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  return { ...state, setMovie, retry };
}
