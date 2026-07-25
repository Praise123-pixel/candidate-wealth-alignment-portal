import { Icon } from "../ui";

const gaps = [
  { label: "Corporate Tax", value: -30 },
  { label: "Minimum Wage", value: 50 },
  { label: "Drug Pricing", value: 20 },
  { label: "Green Subsidy", value: -10 },
  { label: "Union Rights", value: 60 },
  { label: "Estate Tax", value: -40 }
];

const votingRows = [
  { bill: "The FAIR Act of 2023", date: "Oct 12, 2023", sarah: "NAY — Pro-Rich", marcus: "YEA — Pro-Regular" },
  { bill: "Wealth Tax Implementation Bill", date: "Sep 28, 2023", sarah: "NAY — Pro-Rich", marcus: "YEA — Pro-Regular" },
  { bill: "Clean Energy Jobs Initiative", date: "Aug 15, 2023", sarah: "YEA — Pro-Regular", marcus: "NAY — Pro-Rich" },
  { bill: "Corporate Subsidy Reduction Act", date: "Jun 04, 2023", sarah: "NAY — Pro-Rich", marcus: "YEA — Pro-Regular" },
  { bill: "Healthcare Premium Cap", date: "May 22, 2023", sarah: "YEA — Pro-Regular", marcus: "YEA — Pro-Regular" }
];

function CandidatePanel({
  candidate,
  title,
  party,
  state,
  score,
  tone
}: {
  candidate: "sarah" | "marcus";
  title: string;
  party: string;
  state: string;
  score: number;
  tone: "purple" | "green";
}) {
  return (
    <article className="compare-candidate-card">
      <div className="compare-person">
        <div className={`compare-avatar compare-avatar-${candidate}`} aria-hidden="true">
          <span />
        </div>
        <div>
          <span className={`party-chip party-chip-${candidate}`}>{party} • {state}</span>
          <h2>{title}</h2>
        </div>
        <Icon name="search" className="candidate-search-icon" />
      </div>
      <div className="candidate-selects">
        <label>
          <span className="sr-only">Party</span>
          <select defaultValue={party}>
            <option>{party}</option>
          </select>
        </label>
        <label>
          <span className="sr-only">Candidate</span>
          <select aria-label={`Select candidate for ${party}`}>
            <option value=""> </option>
          </select>
        </label>
      </div>
      <div className="candidate-score-row">
        <span>ALIGNMENT SCORE</span>
        <strong className={tone}>{score}%</strong>
      </div>
      <div className="candidate-score-track">
        <i className={`candidate-score-fill candidate-score-fill-${tone}`} style={{ width: `${score}%` }} />
      </div>
      <div className="candidate-score-labels">
        <span>REGULARS</span>
        <span>WEALTHY</span>
      </div>
    </article>
  );
}

function VoteBadge({ text }: { text: string }) {
  const regular = text.includes("Regular");
  return <span className={`comparison-vote ${regular ? "comparison-vote-green" : "comparison-vote-purple"}`}>{text}</span>;
}

export function ComparisonPage() {
  return (
    <main className="comparison-main">
      <section className="comparison-titlebar">
        <div>
          <h1>Candidate Comparison</h1>
          <p>Analyze the delta between two legislative records and their economic priorities.</p>
        </div>
        <div className="comparison-actions">
          <select aria-label="Comparison time period" defaultValue="Full Career">
            <option>Full Career</option>
          </select>
          <button className="compare-button">
            <Icon name="swap" className="action-icon" />
            Compare
          </button>
          <button className="export-button">
            <Icon name="download" className="action-icon" />
            Export Report
          </button>
        </div>
      </section>

      <section className="candidate-comparison-grid">
        <CandidatePanel candidate="sarah" title="Sen. Sarah Jenkins" party="Republican" state="Texas" score={28} tone="purple" />
        <div className="versus-badge">VS</div>
        <CandidatePanel candidate="marcus" title="Rep. Marcus Thorne" party="Democrat" state="California" score={74} tone="green" />
      </section>

      <section className="comparison-section">
        <header className="comparison-section-title">
          <span className="comparison-title-icon"><Icon name="chart" /></span>
          <div>
            <h2>Policy Alignment Gap</h2>
            <p>Diverging delta chart showing where candidates differ across specific legislative domains.</p>
          </div>
        </header>

        <div className="policy-grid">
          <article className="delta-card">
            <h3>Sectoral Delta Analysis</h3>
            <p>Values represent the percentage point difference in 'Pro-Regular' voting.</p>
            <div className="delta-chart">
              {gaps.map((gap) => (
                <div className="delta-row" key={gap.label}>
                  <span className="delta-label">{gap.label}</span>
                  <div className="delta-axis">
                    <i
                      className={gap.value > 0 ? "delta-positive" : "delta-negative"}
                      style={{
                        width: `${Math.abs(gap.value) * 0.75}%`,
                        left: gap.value > 0 ? "50%" : `${50 - Math.abs(gap.value) * 0.75}%`
                      }}
                    />
                  </div>
                </div>
              ))}
              <div className="delta-axis-label">Alignment Gap</div>
            </div>
          </article>

          <aside className="comparison-side">
            <article className="takeaways-card">
              <h3><Icon name="bolt" /> Comparison Takeaways</h3>
              <ol>
                <li><span>1</span><p><strong>Labor Rights Divergence:</strong> Candidate B is <b>25% more likely</b> to vote for pro-regular labor laws compared to Candidate A, specifically in collective bargaining.</p></li>
                <li><span>2</span><p><strong>Tax Policy Alignment:</strong> Both candidates show a significant preference for corporate-sponsored tax breaks, with Candidate A voting for wealthy-interests in <em>82%</em> of fiscal bills.</p></li>
                <li><span>3</span><p><strong>Health Care Contrast:</strong> On 4 major health initiatives, their records are mirrored; Candidate A focuses on market deregulation while B supports public subsidies.</p></li>
              </ol>
            </article>

            <article className="cluster-card">
              <h3><Icon name="layers" /> WEALTH CLUSTERING</h3>
              <div className="scatter-plot" aria-label="Wealth clustering scatter plot">
                <i style={{ left: "13%", top: "68%" }} />
                <i style={{ left: "31%", top: "43%" }} />
                <i style={{ left: "57%", top: "29%" }} />
                <i className="large" style={{ left: "76%", top: "9%" }} />
                <i className="large" style={{ left: "97%", top: "75%" }} />
              </div>
              <p>Visualizing bill clusters where corporate interest (Y) meets voter impact (X).</p>
            </article>
          </aside>
        </div>
      </section>

      <section className="comparison-section voting-section">
        <header className="comparison-section-title">
          <span className="comparison-title-icon"><Icon name="shield" /></span>
          <div>
            <h2>Divergent Voting Record</h2>
            <p>Parallel list of specific bills where these candidates cast opposing votes.</p>
          </div>
        </header>

        <div className="comparison-table-wrap">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Legislation &amp; Date</th>
                <th>Sarah Jenkins</th>
                <th>Marcus Thorne</th>
              </tr>
            </thead>
            <tbody>
              {votingRows.map((row) => (
                <tr key={row.bill}>
                  <td>
                    <strong>{row.bill}</strong>
                    <small><Icon name="clock" /> {row.date} • HR-8291</small>
                  </td>
                  <td><VoteBadge text={row.sarah} /></td>
                  <td><VoteBadge text={row.marcus} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <button className="view-divergence">View full divergence list (42 more) <Icon name="chevron-right" /></button>
        </div>
      </section>
    </main>
  );
}
