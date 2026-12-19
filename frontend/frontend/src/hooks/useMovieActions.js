import { useCallback, useState } from "react";
import { useMovies } from "../context/MoviesContext";
import { useToast } from "../context/ToastContext";
import { useConfirm } from "../components/common/ConfirmDialog";
import { STATUS } from "../utils/format";

/**
 * The one place that knows how to toggle a favorite, change a status or delete a movie.
 * Cards, the watchlist and the details page all use it, so behaviour and messages stay identical.
 * Each action resolves to the updated movie (or true / null when it fails or is cancelled).
 */
export default function useMovieActions() {
  const { update, remove } = useMovies();
  const toast = useToast();
  const confirm = useConfirm();
  const [busy, setBusy] = useState(() => new Set());

  const track = useCallback(async (id, task) => {
    setBusy((s) => new Set(s).add(id));
    try { return await task(); }
    finally { setBusy((s) => { const next = new Set(s); next.delete(id); return next; }); }
  }, []);

  const toggleFavorite = useCallback((movie) => track(movie.id, async () => {
    try {
      const res = await update(movie.id, { isFavorite: !movie.isFavorite });
      toast.success(res.data.isFavorite ? `“${movie.title}” added to Favorites` : `“${movie.title}” removed from Favorites`);
      return res.data;
    } catch (e) { toast.error(e.message); return null; }
  }), [track, update, toast]);

  const changeStatus = useCallback((movie, status) => track(movie.id, async () => {
    try {
      const res = await update(movie.id, { status });
      toast.success(`“${movie.title}” marked as ${STATUS[status].label}`);
      return res.data;
    } catch (e) { toast.error(e.message); return null; }
  }), [track, update, toast]);

  const deleteMovie = useCallback(async (movie) => {
    const ok = await confirm({
      title: "Delete Movie?",
      message: `Remove “${movie.title}” from your collection permanently.`,
      confirmLabel: "Confirm Delete",
    });
    if (!ok) return false;
    return track(movie.id, async () => {
      try { await remove(movie.id); toast.success(`“${movie.title}” deleted`); return true; }
      catch (e) { toast.error(e.message); return false; }
    });
  }, [confirm, track, remove, toast]);

  return { toggleFavorite, changeStatus, deleteMovie, isBusy: (id) => busy.has(id) };
}
