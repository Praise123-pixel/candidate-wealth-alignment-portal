import { MouseEvent } from "react";
import { navItems } from "./data";

export function Icon({
  name,
  className = ""
}: {
  name:
    | "users"
    | "clock"
    | "database"
    | "search"
    | "globe"
    | "share"
    | "pulse"
    | "chart"
    | "arrow"
    | "download"
    | "filter"
    | "external"
    | "chevron-right"
    | "info"
    | "swap"
    | "bolt"
    | "layers"
    | "shield"
    | "trend";
  className?: string;
}) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const
  };

  switch (name) {
    case "users":
      return (
        <svg {...common}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
          <circle cx="9.5" cy="7" r="3" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 4.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "clock":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 3" />
        </svg>
      );
    case "database":
      return (
        <svg {...common}>
          <ellipse cx="12" cy="5" rx="7" ry="3" />
          <path d="M5 5v14c0 1.66 3.13 3 7 3s7-1.34 7-3V5" />
          <path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" />
        </svg>
      );
    case "search":
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.35-4.35" />
        </svg>
      );
    case "globe":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3a15.3 15.3 0 0 1 0 18" />
          <path d="M12 3a15.3 15.3 0 0 0 0 18" />
        </svg>
      );
    case "share":
      return (
        <svg {...common}>
          <circle cx="18" cy="5" r="2.5" />
          <circle cx="6" cy="12" r="2.5" />
          <circle cx="18" cy="19" r="2.5" />
          <path d="m8.2 11 7.5-4.5" />
          <path d="m8.2 13 7.5 4.5" />
        </svg>
      );
    case "pulse":
      return (
        <svg {...common}>
          <path d="M3 12h4l2.5-6 4 12 2.5-6H21" />
        </svg>
      );
    case "chart":
      return (
        <svg {...common}>
          <path d="M4 19V5" />
          <path d="M10 19V9" />
          <path d="M16 19V12" />
          <path d="M22 19V7" />
        </svg>
      );
    case "arrow":
      return (
        <svg {...common}>
          <path d="M5 12h14" />
          <path d="m13 5 7 7-7 7" />
        </svg>
      );
    case "download":
      return (
        <svg {...common}>
          <path d="M12 3v11" />
          <path d="m7 10 5 5 5-5" />
          <path d="M5 21h14" />
        </svg>
      );
    case "filter":
      return (
        <svg {...common}>
          <path d="M4 6h16" />
          <path d="M7 12h10" />
          <path d="M10 18h4" />
        </svg>
      );
    case "external":
      return (
        <svg {...common}>
          <path d="M14 5h5v5" />
          <path d="M10 14 19 5" />
          <path d="M19 14v5h-14V5h5" />
        </svg>
      );
    case "chevron-right":
      return (
        <svg {...common}>
          <path d="m9 6 6 6-6 6" />
        </svg>
      );
    case "info":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 10v6" />
          <path d="M12 7h.01" />
        </svg>
      );
    case "swap":
      return (
        <svg {...common}>
          <path d="M7 7h12" />
          <path d="m10 4-3 3 3 3" />
          <path d="M17 17H5" />
          <path d="m14 14 3 3-3 3" />
        </svg>
      );
    case "bolt":
      return (
        <svg {...common}>
          <path d="m13 2-9 12h7l-1 8 9-12h-7z" />
        </svg>
      );
    case "layers":
      return (
        <svg {...common}>
          <path d="m12 2 9 5-9 5-9-5 9-5Z" />
          <path d="m3 12 9 5 9-5" />
          <path d="m3 17 9 5 9-5" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "trend":
      return (
        <svg {...common}>
          <path d="m3 17 6-6 4 4 8-8" />
          <path d="M15 7h6v6" />
        </svg>
      );
  }
}

export function SiteHeader({
  onNavigate
}: {
  onNavigate: (event: MouseEvent<HTMLElement>, path: string) => void;
}) {
  return (
    <header className="topbar">
      <a href="/" className="brand" onClick={(event) => onNavigate(event, "/")}>
        <div className="brand-badge">
          <Icon name="pulse" className="brand-badge-icon" />
        </div>
        <span>Candidate Wealth Alignment Explorer</span>
      </a>

      <nav className="nav-links" aria-label="Primary">
        {navItems.map((item) => (
          <a href={item.path} key={item.label} onClick={(event) => onNavigate(event, item.path)}>
            {item.label}
          </a>
        ))}
      </nav>

      <div className="topbar-actions">
        <div className="compact-search">
          <Icon name="search" className="compact-search-icon" />
          <span>Search...</span>
        </div>
        <button className="icon-button" aria-label="Language">
          <Icon name="globe" className="small-icon" />
        </button>
        <button className="icon-button" aria-label="Share">
          <Icon name="share" className="small-icon" />
        </button>
        <div className="avatar" aria-hidden="true" />
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <>
      <footer className="footer">
        <div className="footer-brand">
          <div className="brand-badge small-badge">
            <Icon name="pulse" className="brand-badge-icon" />
          </div>
          <div>
            <strong>Candidate Wealth Alignment Explorer</strong>
            <p>Increasing transparency in political voting patterns through rigorous data analysis.</p>
          </div>
        </div>

        <div className="footer-links">
          {["GitHub", "License", "Contact", "Sources"].map((title) => (
            <div key={title}>
              <strong>{title}</strong>
              <a href="/">View Documentation</a>
              <a href="/">API Access</a>
            </div>
          ))}
        </div>
      </footer>

      <div className="footer-meta">
        <span>&copy; 2026 Candidate Wealth Alignment Explorer. All rights reserved.</span>
        <div>
          <a href="/">Privacy Policy</a>
          <a href="/">Terms of Service</a>
        </div>
      </div>
    </>
  );
}
