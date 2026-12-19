import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

/** Sidebar + sticky top bar + fluid content (max 1440px). Every page renders inside <Outlet />. */
export default function MainLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile drawer after navigating, and start each page at the top.
  useEffect(() => { setMenuOpen(false); window.scrollTo(0, 0); }, [pathname]);

  return (
    <div className="flex min-h-screen bg-surface">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onMenu={() => setMenuOpen(true)} />
        <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-gutter-lg px-gutter-md py-gutter-lg lg:px-gutter-xl lg:py-gutter-xl">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
