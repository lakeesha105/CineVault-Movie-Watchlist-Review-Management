import { useNavigate, useParams } from "react-router-dom";
import { Clapperboard } from "lucide-react";
import { useMovies } from "../context/MoviesContext";
import { useToast } from "../context/ToastContext";
import useMovie from "../hooks/useMovie";
import useDocumentTitle from "../hooks/useDocumentTitle";
import MovieForm from "../components/movies/MovieForm";
import EmptyState from "../components/common/EmptyState";
import ErrorState from "../components/common/ErrorState";
import { BlockSkeleton } from "../components/common/LoadingState";

const Heading = ({ title, text }) => (
  <section>
    <h1 className="font-headline text-headline-lg text-on-surface">{title}</h1>
    <p className="mt-1 font-body text-body-md text-on-surface-muted">{text}</p>
  </section>
);

function AddMovie() {
  useDocumentTitle("Add Movie");
  const { create } = useMovies();
  const toast = useToast();
  const navigate = useNavigate();
  const submit = async (payload) => {
    const res = await create(payload);          // POST /api/movies
    toast.success(`“${res.data.title}” was added to your CineVault`);
    navigate(`/movies/${res.data.id}`);
  };
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-gutter-lg">
      <Heading title="Add New Movie" text="Log a film to your watchlist, diary, or personal favorites." />
      <MovieForm onSubmit={submit} cancelTo="/movies" />
    </div>
  );
}

function EditMovie({ id }) {
  const { movie, loading, error, notFound, retry } = useMovie(id);   // GET /api/movies/:id
  const { update } = useMovies();
  const toast = useToast();
  const navigate = useNavigate();
  useDocumentTitle(movie ? `Edit ${movie.title}` : "Edit Movie");

  if (loading) return <div className="mx-auto w-full max-w-4xl"><BlockSkeleton className="h-[32rem]" /></div>;
  if (notFound) return <EmptyState icon={Clapperboard} title="Movie not found" text="This movie doesn't exist or was deleted." actionLabel="Back to All Movies" to="/movies" />;
  if (error) return <ErrorState message={error} onRetry={retry} title="Couldn't load this movie" />;

  const submit = async (payload) => {
    const res = await update(id, payload);      // PUT /api/movies/:id
    toast.success(`“${res.data.title}” was updated`);
    navigate(`/movies/${id}`);
  };
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-gutter-lg">
      <Heading title="Edit Movie" text={`Update the details for “${movie.title}”.`} />
      <MovieForm key={movie.id} movie={movie} onSubmit={submit} cancelTo={`/movies/${id}`} />
    </div>
  );
}

/** One page for both routes: /movies/new (add) and /movies/:id/edit (edit). */
export default function AddEditMovie() {
  const { id } = useParams();
  return id ? <EditMovie id={id} /> : <AddMovie />;
}
