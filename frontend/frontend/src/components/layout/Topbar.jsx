import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, Plus, Search } from "lucide-react";

// Page names for the breadcrumb, matched against the current URL.
function pageName(pathname) {
  if (pathname === "/") return "Dashboard";
  if (pathname === "/movies") return "All Movies";
  if (pathname === "/movies/new") return "Add Movie";
  if (pathname.endsWith("/edit")) return "Edit Movie";
  if (pathname.startsWith("/movies/")) return "Movie Details";
  if (pathname === "/watchlist") return "Watchlist";
  if (pathname === "/watched") return "Watched Movies";
  if (pathname === "/favorites") return "Favorites";
  if (pathname === "/statistics") return "Statistics";
  return "Not Found";
}

/** 64px sticky top bar: menu button (mobile), breadcrumb, quick title search, Add Movie. */
export default function Topbar({ onMenu }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  // Press "/" anywhere (outside a text field) to jump to the search box.
  useEffect(() => {
    const onKey = (e) => {
      const tag = document.activeElement?.tagName;
      if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(tag)) { e.preventDefault(); inputRef.current?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const submit = (e) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/movies?q=${encodeURIComponent(q)}` : "/movies");
    setQuery("");
    inputRef.current?.blur();
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-gutter-md border-b border-outline bg-surface/90 px-gutter-md backdrop-blur-md lg:px-gutter-xl">
      <div className="flex min-w-0 items-center gap-gutter-sm">
        <button type="button" aria-label="Open navigation" aria-controls="app-sidebar" onClick={onMenu} className="rounded p-2 text-on-surface-muted hover:bg-surface-card hover:text-on-surface lg:hidden">
          <Menu className="h-5 w-5" />
        </button>
        <div className="flex min-w-0 items-center gap-2 text-body-sm">
          <span className="hidden text-on-surface-muted sm:inline">CineVault</span>
          <span className="hidden text-on-surface-muted sm:inline">/</span>
          <span className="truncate font-title text-title-md text-on-surface">{pageName(pathname)}</span>
        </div>
      </div>
      <div className="flex items-center gap-gutter-sm">
        <form onSubmit={submit} role="search" className="relative hidden sm:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-on-surface-muted" aria-hidden="true" />
          <input ref={inputRef} type="search" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search movies by title" placeholder="Search movies..."
            className="w-56 rounded border border-outline bg-surface-secondary py-1.5 pl-9 pr-9 text-body-sm text-on-surface placeholder-on-surface-muted transition-colors hover:border-outline-strong focus:border-primary focus:outline-none lg:w-64" />
          <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded bg-surface-card px-1.5 py-0.5 font-mono text-label-sm text-on-surface-muted">/</kbd>
        </form>
        <Link to="/movies/new" className="inline-flex items-center gap-1.5 rounded bg-primary px-3.5 py-2 font-label text-label-md text-on-primary transition-colors duration-state-change hover:bg-primary-hover">
          <Plus className="h-4 w-4" aria-hidden="true" /> <span>Add Movie</span>
        </Link>
      </div>
    </header>
  );
}
