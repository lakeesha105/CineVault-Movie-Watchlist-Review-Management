import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ToastProvider } from "./context/ToastContext";
import { MoviesProvider } from "./context/MoviesContext";
import { ConfirmProvider } from "./components/common/ConfirmDialog";
import MainLayout from "./components/layout/MainLayout";
import Dashboard from "./pages/Dashboard";
import AllMovies from "./pages/AllMovies";
import Watchlist from "./pages/Watchlist";
import WatchedMovies from "./pages/WatchedMovies";
import Favorites from "./pages/Favorites";
import MovieDetails from "./pages/MovieDetails";
import AddEditMovie from "./pages/AddEditMovie";
import Statistics from "./pages/Statistics";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <ConfirmProvider>
          <MoviesProvider>
            <Routes>
              <Route element={<MainLayout />}>
                <Route path="/" element={<Dashboard />} />
                <Route path="/movies" element={<AllMovies />} />
                <Route path="/movies/new" element={<AddEditMovie />} />
                <Route path="/movies/:id" element={<MovieDetails />} />
                <Route path="/movies/:id/edit" element={<AddEditMovie />} />
                <Route path="/watchlist" element={<Watchlist />} />
                <Route path="/watched" element={<WatchedMovies />} />
                <Route path="/favorites" element={<Favorites />} />
                <Route path="/statistics" element={<Statistics />} />
                <Route path="/add" element={<Navigate to="/movies/new" replace />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </MoviesProvider>
        </ConfirmProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
