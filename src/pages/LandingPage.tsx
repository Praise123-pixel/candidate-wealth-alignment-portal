import { MouseEvent } from "react";
import { impactItems, stats } from "../data";
import { Icon } from "../ui";

export function LandingPage({
  onNavigate
}: {
  onNavigate: (event: MouseEvent<HTMLElement>, path: string) => void;
}) {
  return (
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
          <button className="button button-primary" onClick={(event) => onNavigate(event, "/candidate/maria-silva")}>
            <span>Explore Candidates</span>
            <Icon name="arrow" className="button-icon" />
          </button>
          <button className="button button-secondary" onClick={(event) => onNavigate(event, "/compare")}>Compare Two Candidates</button>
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
              <a href="/" onClick={(event) => onNavigate(event, "/")}>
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
  );
}
