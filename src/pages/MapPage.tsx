import { useState } from "react";
import { Icon } from "../ui";

const performers = [
  { name: "Sen. Sarah Jenkins", focus: "People-First", party: "Democrat", state: "VT", score: 94 },
  { name: "Rep. Marcus Thorne", focus: "People-First", party: "Democrat", state: "OR", score: 91 },
  { name: "Sen. James O'Malley", focus: "People-First", party: "Independent", state: "MA", score: 88 },
  { name: "Rep. Linda Sanchez", focus: "People-First", party: "Democrat", state: "CA", score: 86 },
  { name: "Sen. Robert Sterling", focus: "Wealth-Focused", party: "Republican", state: "TX", score: 12 },
  { name: "Rep. David Vance", focus: "Wealth-Focused", party: "Republican", state: "FL", score: 15 }
];

const policyOptions = ["Healthcare", "Climate", "Taxation", "Education"];

export function MapPage() {
  const [chamber, setChamber] = useState("Senate");
  const [year, setYear] = useState(2021);
  const [range, setRange] = useState(33);
  const [policies, setPolicies] = useState(policyOptions);
  const [applied, setApplied] = useState(false);

  const togglePolicy = (policy: string) => {
    setPolicies((current) => current.includes(policy) ? current.filter((item) => item !== policy) : [...current, policy]);
    setApplied(false);
  };

  return (
    <main className="map-page">
      <aside className="analysis-sidebar">
        <h2><Icon name="filter" /> Analysis Filters</h2>

        <div className="filter-group">
          <h3>TIME PERIOD</h3>
          <div className="range-labels"><span>2020</span><span>2024</span></div>
          <input
            type="range"
            min="2020"
            max="2024"
            value={year}
            onChange={(event) => { setYear(Number(event.target.value)); setApplied(false); }}
            aria-label="Time period"
          />
          <span className="range-current">Selected: {year}</span>
        </div>

        <div className="filter-group">
          <h3>CONGRESSIONAL CHAMBER</h3>
          <div className="segmented-control">
            {["Senate", "House"].map((item) => (
              <button
                className={chamber === item ? "active" : ""}
                onClick={() => { setChamber(item); setApplied(false); }}
                key={item}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <h3>POLITICAL PARTY</h3>
          <div className="party-filters">
            <button className="democrat-filter">Democrats</button>
            <button className="republican-filter">Republicans</button>
            <button className="independent-filter">Independent</button>
          </div>
        </div>

        <div className="filter-group policy-filters">
          <h3>POLICY AREAS</h3>
          {policyOptions.map((policy) => (
            <label key={policy}>
              <input type="checkbox" checked={policies.includes(policy)} onChange={() => togglePolicy(policy)} />
              <span>{policy}</span>
            </label>
          ))}
        </div>

        <div className="filter-group alignment-filter">
          <h3>ALIGNMENT RANGE</h3>
          <div className="range-labels"><span>0%</span><span>100%</span></div>
          <input
            type="range"
            min="0"
            max="100"
            value={range}
            onChange={(event) => { setRange(Number(event.target.value)); setApplied(false); }}
            aria-label="Alignment range"
          />
          <span className="range-current">Minimum: {range}%</span>
          <p>Filter by percentile of alignment with regular citizens.</p>
          <button className="apply-analysis" onClick={() => setApplied(true)}>
            {applied ? "Analysis Applied" : "Apply Analysis"}
          </button>
        </div>
      </aside>

      <div className="map-content">
        <section className="map-heading">
          <div>
            <h1>Geographic Wealth Alignment</h1>
            <p>Visualizing how congressional districts prioritize constituents vs. wealth interests.</p>
          </div>
          <div className="map-actions">
            <button><Icon name="download" /> Export CSV</button>
            <button><Icon name="layers" /> Layers</button>
          </div>
        </section>

        <section className="map-visualization" aria-label="United States wealth alignment map">
          <div className="state-shape state-washington" />
          <div className="state-shape state-oregon" />
          <div className="state-shape state-california" />
          <div className="state-shape state-idaho" />
          <div className="state-shape state-texas" />
          <div className="state-shape state-florida" />
          <div className="state-shape state-new-york" />

          <article className="map-tooltip">
            <div className="tooltip-title"><h2>California</h2><span>82%</span></div>
            <h3>TOP PERFORMERS</h3>
            <div><i className="mini-person mini-person-one" /><span>Jenkins (D)</span><strong>94%</strong></div>
            <div><i className="mini-person mini-person-two" /><span>Vance (R)</span><strong>82%</strong></div>
          </article>

          <div className="map-legend">
            <strong>ALIGNMENT SCORE SCALE</strong>
            <i />
            <div><span>Pro-Wealthy</span><span>Neutral</span><span>Pro-People</span></div>
            <div><small>0%</small><small>50%</small><small>100%</small></div>
          </div>

          <div className="map-hint"><Icon name="info" /> Hover over states to see regional alignment details.</div>
        </section>

        <section className="map-data-grid">
          <article className="distribution-panel">
            <header>
              <div><h2>Alignment Distribution</h2><p>Current filtered set of 535 members.</p></div>
              <Icon name="trend" />
            </header>
            <div className="distribution-chart">
              {[14, 24, 40, 68, 94, 118, 86, 58, 30, 16].map((height, index) => (
                <div className="distribution-bar-wrap" key={index}>
                  <i style={{ height }} />
                  {index % 2 === 0 && <span>{index * 10}-{index * 10 + 10}</span>}
                </div>
              ))}
            </div>
            <div className="distribution-meta">
              <span><i /> Mean Alignment: 54%</span>
              <span>Median: 58%</span>
              <span>Std Dev: 14.2</span>
            </div>
          </article>

          <article className="performers-panel">
            <header>
              <h2>Top/Bottom Alignment Performers</h2>
              <button>View All Leaders <Icon name="chevron-right" /></button>
            </header>
            <div className="performers-head"><span>CANDIDATE</span><span>PARTY/STATE</span><span>ALIGNMENT SCORE</span></div>
            {performers.map((person) => {
              const high = person.score > 50;
              return (
                <div className="performer-row" key={person.name}>
                  <div className="performer-name">
                    <i className="performer-avatar" />
                    <div><strong>{person.name}</strong><small>{person.focus}</small></div>
                  </div>
                  <div className="performer-party">{person.party}<span>{person.state}</span></div>
                  <div className={`performer-score ${high ? "high" : "low"}`}>
                    <strong><Icon name="trend" /> {person.score}%</strong>
                    <i><span style={{ width: `${person.score}%` }} /></i>
                  </div>
                </div>
              );
            })}
          </article>
        </section>

        <section className="map-accessibility">
          <strong>ACCESSIBILITY: MAP DESCRIPTION</strong>
          <p>
            The map shows the United States colored by Wealth Alignment Score. Dark green states like Washington and
            California indicate a high alignment with the interests of regular citizens (80%+). Dark purple states like
            Florida and Texas indicate alignment closer to 10-20%, reflecting voting patterns that more frequently favor
            wealthy interests according to our methodology. You can use the filter rail to refine these results by chamber,
            party, or specific policy areas.
          </p>
        </section>
      </div>
    </main>
  );
}
