import { MouseEvent } from "react";
import { voteRows } from "../data";
import { Icon } from "../ui";

export function CandidateProfilePage({
  onNavigate
}: {
  onNavigate: (event: MouseEvent<HTMLElement>, path: string) => void;
}) {
  return (
    <main className="profile-main">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <a href="/" onClick={(event) => onNavigate(event, "/")}>
          Home
        </a>
        <Icon name="chevron-right" className="breadcrumb-icon" />
        <a href="/" onClick={(event) => onNavigate(event, "/")}>
          Explore Candidates
        </a>
        <Icon name="chevron-right" className="breadcrumb-icon" />
        <span>Maria Silva</span>
      </nav>

      <section className="profile-grid">
        <aside className="profile-summary">
          <div className="candidate-card">
            <div className="candidate-photo" />
            <h1>Maria Silva</h1>
            <div className="candidate-meta">
              <span>ABC Party</span>
              <span className="meta-separator" />
              <span>State: SP</span>
            </div>
          </div>

          <div className="score-card">
            <div className="score-card-label">Alignment Score</div>
            <div className="score-card-value">
              37 <span>/ 100</span>
            </div>
            <div className="score-pill">
              Slightly favors regular people
              <Icon name="info" className="info-inline" />
            </div>
            <p className="score-quote">
              &quot;Committed to equitable growth and
              <br />
              expanding access to education for all
              <br />
              citizens of SP.&quot;
            </p>
          </div>
        </aside>

        <div className="profile-content">
          <section className="spectrum-card">
            <div className="spectrum-card-header">
              <div>
                <div className="micro-title">Wealth Alignment Spectrum</div>
                <div className="spectrum-labels">
                  <span className="green">Favor Regular People</span>
                  <span className="purple">Favor Wealthy People</span>
                </div>
              </div>
              <div className="percentile-box">
                <span>National Percentile</span>
                <strong>42th</strong>
              </div>
            </div>

            <div className="spectrum-track">
              <div className="spectrum-track-fill" />
              <div className="spectrum-marker">
                <span className="spectrum-pin" />
                <span className="spectrum-note">You are here</span>
              </div>
            </div>
          </section>

          <section className="mini-chart-grid">
            <article className="mini-chart-card">
              <div className="mini-card-title">Score Distribution</div>
              <p>How this candidate compares to the full chamber</p>
              <svg viewBox="0 0 360 168" className="area-chart" aria-hidden="true">
                <path
                  d="M4 156 C 68 140, 92 84, 132 58 C 175 28, 216 22, 256 54 C 296 84, 322 136, 356 150 L356 166 L4 166 Z"
                  className="area-fill"
                />
                <path
                  d="M4 156 C 68 140, 92 84, 132 58 C 175 28, 216 22, 256 54 C 296 84, 322 136, 356 150"
                  className="area-line"
                />
              </svg>
              <div className="mini-axis">
                {["10%", "20%", "30%", "40%", "50%", "60%", "70%", "80%", "90%", "100%"].map((tick) => (
                  <span key={tick}>{tick}</span>
                ))}
              </div>
            </article>

            <article className="mini-chart-card">
              <div className="mini-card-title">Vote Alignment Timeline</div>
              <p>Consistency of economic alignment over time</p>
              <div className="timeline-chart">
                <div className="timeline-grid">
                  {[100, 75, 50, 25, 0].map((tick) => (
                    <div key={tick} className="timeline-line">
                      <span>{tick}</span>
                    </div>
                  ))}
                </div>
                <svg viewBox="0 0 340 150" className="timeline-svg" aria-hidden="true">
                  <path d="M0 150 V115 H70 V108 H145 V100 H210 V103 H278 V104 H340 V150 Z" className="timeline-area" />
                  <path d="M0 115 H70 V108 H145 V100 H210 V103 H278 V104 H340" className="timeline-path" />
                </svg>
                <div className="mini-axis years-axis">
                  {["2019", "2020", "2021", "2022", "2023", "2024"].map((tick) => (
                    <span key={tick}>{tick}</span>
                  ))}
                </div>
              </div>
            </article>
          </section>
        </div>
      </section>

      <section className="record-section">
        <div className="record-header">
          <div>
            <h2>Detailed Legislative Record</h2>
            <p>Every vote tracked and analyzed for economic alignment.</p>
          </div>
          <div className="record-actions">
            <button className="button button-secondary button-small">
              <Icon name="download" className="small-icon" />
              Download CSV
            </button>
            <button className="button button-blue button-small">Compare Candidates</button>
          </div>
        </div>

        <div className="table-card">
          <div className="table-toolbar">
            <span className="toolbar-left">
              <Icon name="filter" className="toolbar-icon" />
              Filtering 25 total records
            </span>
            <a href="/" onClick={(event) => onNavigate(event, "/")}>
              How do we score these votes?
            </a>
          </div>

          <table className="record-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Bill Title</th>
                <th>Vote</th>
                <th>Alignment</th>
                <th>Source</th>
              </tr>
            </thead>
            <tbody>
              {voteRows.map((row) => (
                <tr key={`${row.date}-${row.bill}`}>
                  <td>{row.date}</td>
                  <td className="bill-cell">{row.bill}</td>
                  <td>
                    <span className={`vote-pill vote-pill-${row.voteTone}`}>{row.vote}</span>
                  </td>
                  <td>
                    <span className={`alignment-pill alignment-pill-${row.alignmentTone}`}>
                      <i className={`legend-dot ${row.alignmentTone === "green" ? "green-dot" : "purple-dot"}`} />
                      {row.alignment}
                    </span>
                  </td>
                  <td>
                    <button className="source-link" aria-label={`Open source for ${row.bill}`}>
                      <Icon name="external" className="table-icon" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="table-footer">
            <span>Showing 1 to 25 of 142 votes</span>
            <div className="pager">
              <button className="pager-button">&lt;</button>
              <button className="pager-button active">1</button>
              <button className="pager-button">2</button>
              <button className="pager-button">3</button>
              <span>...</span>
              <button className="pager-button">6</button>
              <button className="pager-button">&gt;</button>
            </div>
          </div>
        </div>
      </section>

      <section className="method-callout">
        <h3>How this data is verified</h3>
        <p>
          We use a transparent, reproducible methodology to categorize every vote based on official
          congressional transcripts and third-party economic impact assessments.
        </p>
        <button className="button button-blue button-callout">Read Our Full Methodology</button>
      </section>
    </main>
  );
}
