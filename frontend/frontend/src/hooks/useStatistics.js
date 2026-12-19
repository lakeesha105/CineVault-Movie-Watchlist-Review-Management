import { useCallback, useEffect, useState } from "react";
import { getStatistics } from "../services/movieService";

/** Loads GET /api/statistics, and again whenever `version` changes (after any edit). */
export default function useStatistics(version = 0) {
  const [state, setState] = useState({ stats: null, loading: true, error: "" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    getStatistics().then(
      (stats) => active && setState({ stats, loading: false, error: "" }),
      (error) => active && setState({ stats: null, loading: false, error: error.message })
    );
    return () => { active = false; };
  }, [version, attempt]);

  const retry = useCallback(() => { setState((s) => ({ ...s, loading: true, error: "" })); setAttempt((n) => n + 1); }, []);
  return { ...state, retry };
}
