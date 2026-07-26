import { MouseEvent, useEffect, useState } from "react";
import { CandidateProfilePage } from "./pages/CandidateProfilePage";
import { ComparisonPage } from "./pages/ComparisonPage";
import { LandingPage } from "./pages/LandingPage";
import { MapPage } from "./pages/MapPage";
import { SiteFooter, SiteHeader } from "./ui";

function usePathname() {
  const [pathname, setPathname] = useState(window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = (path: string) => {
    if (path === pathname) {
      return;
    }

    window.history.pushState({}, "", path);
    setPathname(path);
  };

  return { pathname, navigate };
}

function RootApp() {
  const { pathname, navigate } = usePathname();

  const onNavigate = (event: MouseEvent<HTMLElement>, path: string) => {
    event.preventDefault();
    navigate(path);
  };

  return (
    <div className="page-shell">
      <div className="page-card">
        <SiteHeader onNavigate={onNavigate} />
        {pathname === "/candidate/maria-silva" ? (
          <CandidateProfilePage onNavigate={onNavigate} />
        ) : pathname === "/compare" ? (
          <ComparisonPage />
        ) : pathname === "/map" ? (
          <MapPage />
        ) : (
          <LandingPage onNavigate={onNavigate} />
        )}
        <SiteFooter />
      </div>
    </div>
  );
}

export default RootApp;
