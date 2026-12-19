import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Clock, Heart, Loader2, Play, Save } from "lucide-react";
import { formatDate } from "../../utils/format";

const GENRES = ["Action", "Adventure", "Animation", "Comedy", "Crime", "Documentary", "Drama", "Fantasy", "Horror", "Mystery", "Romance", "Sci-Fi", "Thriller", "War", "Western"];
const STATUS_OPTIONS = [
  { value: "PLANNED", label: "Planned", icon: Clock, on: "peer-checked:bg-info-container peer-checked:text-on-info-container peer-checked:border-info/50" },
  { value: "WATCHING", label: "Watching", icon: Play, on: "peer-checked:bg-warning-container peer-checked:text-on-warning-container peer-checked:border-warning/50" },
  { value: "WATCHED", label: "Watched", icon: Check, on: "peer-checked:bg-success-container peer-checked:text-on-success-container peer-checked:border-success/50" },
];

const BLANK = { title: "", releaseYear: "", genre: "", duration: "", director: "", posterUrl: "", description: "", status: "PLANNED", rating: "", review: "", isFavorite: false };

const toForm = (movie) => (movie ? Object.fromEntries(Object.keys(BLANK).map((k) => [k, movie[k] ?? BLANK[k]])) : BLANK);
const isWhole = (v) => /^-?\d+$/.test(String(v).trim());

/** Same rules as the backend (title, year 1888..now, whole duration, rating 1-10), plus the form's required fields. */
function validate(f) {
  const e = {};
  const thisYear = new Date().getFullYear();
  if (!f.title.trim()) e.title = "Movie title is required.";
  if (f.releaseYear === "") e.releaseYear = "Release year is required.";
  else if (!isWhole(f.releaseYear) || f.releaseYear < 1888 || f.releaseYear > thisYear) e.releaseYear = `Enter a year from 1888 to ${thisYear}.`;
  if (!f.genre) e.genre = "Please select a genre.";
  if (f.duration === "") e.duration = "Duration is required.";
  else if (!isWhole(f.duration) || f.duration <= 0 || f.duration > 600) e.duration = "Enter whole minutes from 1 to 600.";
  if (f.rating !== "" && (!isWhole(f.rating) || f.rating < 1 || f.rating > 10)) e.rating = "Rating must be a whole number from 1 to 10.";
  const url = f.posterUrl.trim();
  if (url && !/^(https?:\/\/\S+|\/\S+)$/i.test(url)) e.posterUrl = "Enter a full web address (https://…) or a path like /posters/name.jpg.";
  return e;
}

const Label = ({ text, required, children, className = "" }) => (
  <label className={`flex flex-col gap-1.5 ${className}`}>
    <span className="font-label text-label-md text-on-surface">{text}{required && <span className="text-on-error-container" aria-hidden="true"> *</span>}</span>
    {children}
  </label>
);
const FieldError = ({ id, message }) => message ? <span id={id} role="alert" className="text-body-sm text-on-error-container">{message}</span> : null;

/**
 * One form for both Add and Edit. `movie` present = edit mode.
 * onSubmit(payload) must return a promise; errors it throws are shown in the form.
 */
export default function MovieForm({ movie, onSubmit, cancelTo }) {
  const editing = Boolean(movie);
  const [form, setForm] = useState(() => toForm(movie));
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState("");

  const set = (name) => (e) => {
    setForm((f) => ({ ...f, [name]: e.target.value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };
  const field = (name, extra = {}) => ({ id: `field-${name}`, value: form[name], onChange: set(name), className: "cv-input", "aria-invalid": errors[name] ? "true" : undefined, "aria-describedby": errors[name] ? `err-${name}` : undefined, ...extra });

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`field-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    const num = (v) => (v === "" ? null : Number(v));
    // Only fields the backend accepts. id, addedDate and watchedDate are managed by the server.
    const payload = {
      title: form.title.trim(),
      releaseYear: num(form.releaseYear),
      genre: form.genre,
      duration: num(form.duration),
      director: form.director.trim(),
      posterUrl: form.posterUrl.trim(),
      description: form.description.trim(),
      status: form.status,
      rating: num(form.rating),
      review: form.review.trim(),
      isFavorite: form.isFavorite,
    };
    setSaving(true);
    try { await onSubmit(payload); }
    catch (err) { setServerError(err.message); setSaving(false); }
  }

  const genres = form.genre && !GENRES.includes(form.genre) ? [form.genre, ...GENRES] : GENRES;
  const sectionTitle = "border-b border-outline pb-2 font-headline text-headline-sm text-on-surface";

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-xl rounded-lg border border-outline bg-surface-card p-gutter-lg lg:p-gutter-xl">
      <div className="flex flex-col gap-gutter-md">
        <h2 className={sectionTitle}>Movie Details</h2>
        <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
          <Label text="Movie Title" required className="md:col-span-2">
            <input type="text" placeholder="e.g. Oppenheimer" maxLength={200} {...field("title")} />
            <FieldError id="err-title" message={errors.title} />
          </Label>
          <Label text="Release Year" required>
            <input type="number" inputMode="numeric" placeholder="e.g. 2023" {...field("releaseYear", { className: "cv-input font-mono" })} />
            <FieldError id="err-releaseYear" message={errors.releaseYear} />
          </Label>
          <Label text="Genre" required>
            <select {...field("genre")}>
              <option value="">Select a genre</option>
              {genres.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
            <FieldError id="err-genre" message={errors.genre} />
          </Label>
          <Label text="Duration (minutes)" required>
            <input type="number" inputMode="numeric" placeholder="e.g. 180" {...field("duration", { className: "cv-input font-mono" })} />
            <FieldError id="err-duration" message={errors.duration} />
          </Label>
          <Label text="Director">
            <input type="text" placeholder="e.g. Christopher Nolan" {...field("director")} />
          </Label>
          <Label text="Poster Image URL" className="md:col-span-2">
            <input type="text" inputMode="url" placeholder="https://..." {...field("posterUrl")} />
            <FieldError id="err-posterUrl" message={errors.posterUrl} />
          </Label>
          <Label text="Movie Description" className="md:col-span-2">
            <textarea rows={3} placeholder="Brief synopsis or premise..." {...field("description")} />
          </Label>
        </div>
      </div>

      <div className="flex flex-col gap-gutter-md">
        <h2 className={sectionTitle}>Watch Progress &amp; Review</h2>
        <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
          <fieldset className="flex flex-col gap-1.5 md:col-span-2">
            <legend className="mb-1.5 font-label text-label-md text-on-surface">Watch Status</legend>
            <div className="grid grid-cols-3 gap-2">
              {STATUS_OPTIONS.map(({ value, label, icon: Icon, on }) => (
                <label key={value} className="cursor-pointer">
                  <input type="radio" name="status" value={value} checked={form.status === value} onChange={set("status")} className="peer sr-only" />
                  <span className={`flex items-center justify-center gap-1.5 rounded border border-outline bg-surface-secondary px-3 py-2.5 font-label text-label-md text-on-surface-muted transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-primary ${on}`}>
                    <Icon className="h-4 w-4" aria-hidden="true" /> {label}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <Label text="Watched Date">
            <input id="field-watchedDate" type="text" readOnly disabled className="cv-input font-mono opacity-70"
              value={movie?.watchedDate ? formatDate(movie.watchedDate) : form.status === "WATCHED" ? "Set when you save" : "Not watched yet"} />
            <span className="text-label-sm text-on-surface-muted">Recorded automatically when the status becomes Watched.</span>
          </Label>
          <Label text="Personal Rating (1–10)">
            <input type="number" inputMode="numeric" min={1} max={10} step={1} placeholder="e.g. 9" {...field("rating", { className: "cv-input font-mono" })} />
            <FieldError id="err-rating" message={errors.rating} />
          </Label>
          <div className="flex items-end pb-1 md:col-span-2">
            <label className="inline-flex cursor-pointer select-none items-center gap-3">
              <input type="checkbox" checked={form.isFavorite} onChange={(e) => setForm((f) => ({ ...f, isFavorite: e.target.checked }))} className="h-5 w-5 rounded border-outline bg-surface-secondary accent-primary" />
              <span className="inline-flex items-center gap-2 font-label text-label-lg text-on-surface"><Heart className="h-4 w-4 text-primary" aria-hidden="true" /> Mark as All-Time Favorite</span>
            </label>
          </div>
          <Label text="Personal Review" className="md:col-span-3">
            <textarea rows={3} placeholder="Share your thoughts, favorite scenes, or takeaway..." {...field("review")} />
          </Label>
        </div>
      </div>

      {serverError && <div role="alert" className="rounded bg-error-container px-4 py-3 font-label text-label-md text-on-error-container">{serverError}</div>}

      <div className="flex flex-col-reverse items-center justify-end gap-gutter-sm border-t border-outline pt-gutter-md sm:flex-row">
        <Link to={cancelTo} className="inline-flex w-full items-center justify-center rounded border border-outline bg-surface-secondary px-gutter-lg py-2.5 font-label text-label-lg text-on-surface transition-colors hover:bg-surface-elevated sm:w-auto">Cancel</Link>
        <button type="submit" disabled={saving} className="inline-flex w-full items-center justify-center gap-2 rounded bg-primary px-gutter-lg py-2.5 font-label text-label-lg text-on-primary transition-colors hover:bg-primary-hover sm:w-auto">
          {saving ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Save className="h-4 w-4" aria-hidden="true" />}
          {saving ? "Saving…" : editing ? "Save Changes" : "Add Movie"}
        </button>
      </div>
    </form>
  );
}
