type Stat = {
  value: string;
  label: string;
  icon: "users" | "clock" | "database";
};

type ImpactItem = {
  date: string;
  title: string;
  description: string;
  tag: string;
  tone: "green" | "purple";
};

const navItems = ["Explore", "Compare", "Map", "Data & Method", "About"];

const stats: Stat[] = [
  { value: "542", label: "Candidates Analyzed", icon: "users" },
  { value: "12,403", label: "Votes Processed", icon: "clock" },
  { value: "8", label: "Official Data Sources", icon: "database" }
];

const impactItems: ImpactItem[] = [
  {
    date: "Oct 24, 2023",
    title: "H.R. 4521: America COMPETES Act",
    description: "Infrastructure funding for middle-class communities",
    tag: "Pro-Regular",
    tone: "green"
  },
  {
    date: "Oct 22, 2023",
    title: "S. 1260: Corporate Tax Loophole",
    description: "Tax incentives for top 1% earners",
    tag: "Pro-Wealthy",
    tone: "purple"
  },
  {
    date: "Oct 19, 2023",
    title: "H.R. 1319: American Rescue Plan",
    description: "Direct stimulus to low-income households",
    tag: "Pro-Regular",
    tone: "green"
  }
];

function Icon({ name, className = "" }: { name: Stat["icon"] | "search" | "globe" | "share" | "pulse" | "chart" | "arrow"; className?: string }) {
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
  }
}

function App() {
  return (
    <div className="page-shell">
      <div className="page-card">
        <header className="topbar">
          <div className="brand">
            <div className="brand-badge">
              <Icon name="pulse" className="brand-badge-icon" />
            </div>
            <span>Candidate Wealth Alignment Explorer</span>
          </div>

          <nav className="nav-links" aria-label="Primary">
            {navItems.map((item) => (
              <a href="/" key={item} onClick={(event) => event.preventDefault()}>
                {item}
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

        <main>
          <section className="hero">
            <div className="hero-pill">Transparency in Governance</div>
            <h1>
              See how candidates vote <span className="dash">&mdash;</span> for
              <br />
              <span className="green">regular people</span> or for the
              <br className="mobile-break" />
              <span className="purple"> wealthy.</span>
            </h1>
            <p>
              Deep-dive into congressional records, policy impacts, and wealth alignment scores.
              <br />
              Uncover the economic interests behind every &quot;Aye&quot; and &quot;Nay&quot;.
            </p>

            <div className="hero-cta">
              <button className="button button-primary">
                <span>Explore Candidates</span>
                <Icon name="arrow" className="button-icon" />
              </button>
              <button className="button button-secondary">Compare Two Candidates</button>
            </div>
          </section>

          <section className="wide-search">
            <Icon name="search" className="wide-search-icon" />
            <input
              type="text"
              placeholder="Search by candidate name, political party, or your home state..."
              aria-label="Search candidates"
            />
            <button className="shortcut-button" aria-label="Shortcut helper">
              Ctrl K
            </button>
          </section>

          <section className="stats-grid">
            {stats.map((stat) => (
              <article className="stat-card" key={stat.label}>
                <div className="stat-icon-wrap">
                  <Icon name={stat.icon} className="stat-icon" />
                </div>
                <div>
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              </article>
            ))}
          </section>

          <section className="insights-grid">
            <article className="insight-card trend-card">
              <div className="card-header">
                <div>
                  <h2>
                    <Icon name="chart" className="section-icon" />
                    National Trends
                  </h2>
                  <p>Alignment by state and congressional district</p>
                </div>
              </div>

              <div className="trend-visual">
                <div className="trend-overlay">
                  <div className="trend-kicker">Trend Alert</div>
                  <p>
                    Coastal regions show higher
                    <br />
                    &quot;Regular People&quot; alignment
                    <br />
                    scores this quarter.
                  </p>
                  <a href="/" onClick={(event) => event.preventDefault()}>
                    View Detailed Map
                  </a>
                </div>
              </div>
            </article>

            <article className="insight-card distribution-card">
              <div className="card-header">
                <div>
                  <h2>
                    <Icon name="chart" className="section-icon" />
                    Score Distribution
                  </h2>
                  <p>Number of candidates per alignment range</p>
                </div>
              </div>

              <div className="chart-area" aria-label="Score distribution chart">
                <div className="chart-grid">
                  {[180, 135, 90, 45, 0].map((tick) => (
                    <div className="chart-line" key={tick}>
                      <span>{tick}</span>
                    </div>
                  ))}
                </div>
                <div className="bars">
                  {[
                    { label: "0-20", height: 58 },
                    { label: "21-40", height: 104 },
                    { label: "41-60", height: 153 },
                    { label: "61-80", height: 210 },
                    { label: "81-100", height: 170 }
                  ].map((bar) => (
                    <div className="bar-group" key={bar.label}>
                      <div className="bar" style={{ height: `${bar.height}px` }} />
                      <span>{bar.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="chart-legend">
                <span className="legend-item">
                  <i className="legend-dot purple-dot" />
                  Pro-Wealthy
                </span>
                <span className="legend-item">
                  Pro-Regular
                  <i className="legend-dot green-dot" />
                </span>
              </div>
            </article>

            <article className="insight-card impact-card">
              <div className="card-header">
                <div>
                  <h2>
                    <Icon name="chart" className="section-icon" />
                    Recent Impact
                  </h2>
                  <p>High-influence legislative votes</p>
                </div>
              </div>

              <div className="impact-list">
                {impactItems.map((item) => (
                  <div className="impact-item" key={`${item.date}-${item.title}`}>
                    <div className="impact-topline">
                      <span>{item.date}</span>
                      <span className={`impact-tag impact-tag-${item.tone}`}>{item.tag}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                ))}
              </div>
            </article>
          </section>

          <section className="cta-banner">
            <div>
              <h2>Ready to see the full data?</h2>
              <p>
                Access our complete database of candidates, historical
                <br />
                voting records, and methodology papers.
              </p>
            </div>
            <div className="cta-actions">
              <button className="button button-blue">Get Started Now</button>
              <button className="button button-secondary">Read Methodology</button>
            </div>
          </section>
        </main>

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
                <a href="/" onClick={(event) => event.preventDefault()}>
                  View Documentation
                </a>
                <a href="/" onClick={(event) => event.preventDefault()}>
                  API Access
                </a>
              </div>
            ))}
          </div>
        </footer>

        <div className="footer-meta">
          <span>&copy; 2026 Candidate Wealth Alignment Explorer. All rights reserved.</span>
          <div>
            <a href="/" onClick={(event) => event.preventDefault()}>
              Privacy Policy
            </a>
            <a href="/" onClick={(event) => event.preventDefault()}>
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
