import { Link, NavLink } from "react-router-dom";
import { BarChart3, Bookmark, CheckCircle2, Clapperboard, Film, Heart, LayoutDashboard, Plus, X } from "lucide-react";

export const NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/movies", label: "All Movies", icon: Film, end: true },
  { to: "/watchlist", label: "Watchlist", icon: Bookmark },
  { to: "/watched", label: "Watched Movies", icon: CheckCircle2 },
  { to: "/favorites", label: "Favorites", icon: Heart },
  { to: "/statistics", label: "Statistics", icon: BarChart3 },
];

const linkBase = "flex items-center gap-3 rounded px-3 py-2.5 font-label text-label-lg transition-colors duration-state-change";

/** 256px persistent sidebar on desktop; slides in as a drawer below the lg breakpoint. */
export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <div className="fixed inset-0 z-40 bg-surface/80 backdrop-blur-sm lg:hidden" onClick={onClose} aria-hidden="true" />}
      <aside
        id="app-sidebar"
        aria-label="Sidebar"
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col justify-between border-r border-outline bg-surface-secondary transition-transform duration-surface-enter ease-surface-enter lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex min-h-0 flex-col gap-gutter-lg overflow-y-auto p-gutter-md">
          <div className="flex items-center justify-between px-2 pt-1">
            <Link to="/" onClick={onClose} className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded bg-primary text-on-primary"><Clapperboard className="h-5 w-5" aria-hidden="true" /></span>
              <span className="font-headline text-headline-sm tracking-tight text-on-surface">CineVault</span>
            </Link>
            <button type="button" aria-label="Close navigation" onClick={onClose} className="rounded p-1.5 text-on-surface-muted hover:bg-surface-card hover:text-on-surface lg:hidden">
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav aria-label="Main navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
              <NavLink key={to} to={to} end={end} onClick={onClose}
                className={({ isActive }) => `${linkBase} ${isActive ? "bg-primary text-on-primary" : "text-on-surface-muted hover:bg-surface-card hover:text-on-surface"}`}>
                <Icon className="h-4 w-4" aria-hidden="true" /> <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="flex flex-col gap-gutter-sm border-t border-outline p-gutter-md">
          <Link to="/movies/new" onClick={onClose} className="inline-flex w-full items-center justify-center gap-gutter-sm rounded bg-primary px-gutter-md py-2.5 font-label text-label-lg text-on-primary transition-colors duration-state-change hover:bg-primary-hover">
            <Plus className="h-4 w-4" aria-hidden="true" /> Add New Movie
          </Link>
          <p className="text-center font-label text-label-sm text-on-surface-muted">Personal Cinema Archive</p>
        </div>
      </aside>
    </>
  );
}
