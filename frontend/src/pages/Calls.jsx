
import { useState } from "react";
import { useDashboard } from "../components/DashboardContext";

export default function Calls() {
  const { calls } = useDashboard();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = calls.filter(call => {
    const matchesSearch =
      call.contact.toLowerCase().includes(search.toLowerCase()) ||
      call.company.toLowerCase().includes(search.toLowerCase());

    return matchesSearch &&
      (filter === "All" || call.intent === filter);
  });

  return (
    <div className="dash-content">
      <section className="dash-section">
        <div className="section-header">
          <h2>All Calls ({filtered.length})</h2>
          <div className="section-controls">
            <input
              className="search-input"
              placeholder="Search contact..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <div className="filter-tabs">
              {["All", "High", "Medium", "Low"].map(item => (
                <button
                  key={item}
                  className={`filter-tab ${filter === item ? "active" : ""}`}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="calls-table">
          <div className="table-head">
            <span>Contact</span>
            <span>Duration</span>
            <span>Intent</span>
            <span>Sentiment</span>
            <span>Score</span>
            <span>Time</span>
          </div>

          {filtered.length ? filtered.map(call => (
            <div className="table-row" key={call.id}>
              <span className="col-contact">
                <div className="row-avatar">{call.contact[0]}</div>
                <div>
                  <div className="row-name">{call.contact}</div>
                  <div className="row-company">{call.company}</div>
                </div>
              </span>
              <span className="col-duration">{call.duration}</span>
              <span><span className="badge">{call.intent}</span></span>
              <span><span className="badge">{call.sentiment}</span></span>
              <span>{call.score}</span>
              <span className="col-time">{call.time}</span>
            </div>
          )) : (
            <div className="no-live">No matching calls found.</div>
          )}
        </div>
      </section>
    </div>
  );
}
