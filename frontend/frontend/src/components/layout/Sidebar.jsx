import { Link, NavLink } from "react-router-dom";
import { BarChart3, Bookmark, CheckCircle2, Film, Heart, LayoutDashboard, Plus, X } from "lucide-react";

export const NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true, section: "Browse" },
  { to: "/movies", label: "All Movies", icon: Film, end: true, section: "Browse" },
  { to: "/watchlist", label: "Watchlist", icon: Bookmark, section: "My Library" },
  { to: "/watched", label: "Watched Movies", icon: CheckCircle2, section: "My Library" },
  { to: "/favorites", label: "Favorites", icon: Heart, section: "My Library" },
  { to: "/statistics", label: "Statistics", icon: BarChart3, section: "Insights" },
];

// Section names in order: Browse, My Library, Insights
const SECTIONS = [...new Set(NAV_ITEMS.map((item) => item.section))];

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
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 pb-4 pt-5">
          {/* Logo + mobile close button */}
          <div className="flex items-center justify-between">
            <Link to="/" onClick={onClose} className="flex items-center gap-3">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-on-primary">
                <Film className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="leading-tight">
                <span className="block font-headline text-headline-sm tracking-tight text-on-surface">
                  Cine<span className="text-primary">Vault</span>
                </span>
                <span className="block font-label text-label-sm text-on-surface-muted">Movie Tracker</span>
              </span>
            </Link>
            <button
              type="button"
              aria-label="Close navigation"
              onClick={onClose}
              className="rounded p-1.5 text-on-surface-muted hover:bg-surface-card hover:text-on-surface lg:hidden"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation grouped by section */}
          <nav aria-label="Main navigation">
            {SECTIONS.map((section) => (
              <div key={section}>
                <p className="px-1 pb-2 pt-6 font-label text-label-sm uppercase tracking-[0.18em] text-on-surface-muted">
                  {section}
                </p>
                <div className="flex flex-col gap-2">
                  {NAV_ITEMS.filter((item) => item.section === section).map(({ to, label, icon: Icon, end }) => (
                    <NavLink
                      key={to}
                      to={to}
                      end={end}
                      onClick={onClose}
                      className="relative flex items-center gap-3 rounded-xl border border-outline px-3 py-2.5 font-label text-label-lg text-on-surface transition-colors duration-state-change hover:bg-surface-card"
                    >
                      {({ isActive }) => (
                        <>
                          {/* Red bar on the left edge of the active row */}
                          {isActive && (
                            <span className="absolute -left-4 top-1/2 h-8 w-1 -translate-y-1/2 rounded-r-full bg-primary" aria-hidden="true" />
                          )}
                          <span
                            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors duration-state-change ${
                              isActive ? "bg-primary text-on-primary" : "bg-surface-card text-on-surface"
                            }`}
                          >
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span>{label}</span>
                        </>
                      )}
                    </NavLink>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom: add button */}
        <div className="flex flex-col gap-gutter-sm border-t border-outline p-gutter-md">
          <Link
            to="/movies/new"
            onClick={onClose}
            className="inline-flex w-full items-center justify-center gap-gutter-sm rounded-xl border border-outline px-gutter-md py-3 font-label text-label-lg text-on-surface transition-colors duration-state-change hover:bg-primary hover:text-on-primary"
          >
            <Plus className="h-4 w-4" aria-hidden="true" /> Add New Movie
          </Link>
          <p className="text-center font-label text-label-sm text-on-surface-muted">Personal Cinema Archive</p>
        </div>
      </aside>
    </>
  );
}