import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const MOCK_CALLS = [
  { id: 1, contact: "Priya Sharma", company: "TechNova", phone: "+91 98200 11234", duration: "4:32", intent: "High", sentiment: "Positive", score: 87, status: "Completed", time: "2 min ago", summary: "Interested in enterprise plan, wants demo next week." },
  { id: 2, contact: "Rahul Mehta", company: "FinEdge", phone: "+91 99100 55678", duration: "2:15", intent: "Medium", sentiment: "Neutral", score: 61, status: "Completed", time: "18 min ago", summary: "Asked about pricing, not ready to commit yet." },
  { id: 3, contact: "Ananya Iyer", company: "GrowthStack", phone: "+91 97300 22345", duration: "6:48", intent: "High", sentiment: "Positive", score: 93, status: "Completed", time: "1 hr ago", summary: "Very interested, requested contract details." },
  { id: 4, contact: "Karan Patel", company: "BlueSky SaaS", phone: "+91 98700 44123", duration: "1:05", intent: "Low", sentiment: "Negative", score: 22, status: "Completed", time: "2 hr ago", summary: "Not interested, asked to be removed from list." },
  { id: 5, contact: "Sneha Nair", company: "Orbit Labs", phone: "+91 96500 33456", duration: "3:20", intent: "Medium", sentiment: "Positive", score: 74, status: "Completed", time: "3 hr ago", summary: "Open to follow-up call next Monday." },
  { id: 6, contact: "Vikram Joshi", company: "DataFlow", phone: "+91 99800 66789", duration: "5:10", intent: "High", sentiment: "Positive", score: 89, status: "In Progress", time: "Live", summary: "Discussing integration needs with IT team." },
];

const STATS = [
  { label: "Total Calls", value: "1,284", delta: "+12%", color: "#f97316" },
  { label: "Avg Lead Score", value: "74.2", delta: "+5.1", color: "#8b5cf6" },
  { label: "Positive Sentiment", value: "68%", delta: "+3%", color: "#22c55e" },
  { label: "High Intent", value: "41%", delta: "+8%", color: "#3b82f6" },
];

const intentColor = (i) => i === "High" ? "#22c55e" : i === "Medium" ? "#f97316" : "#ef4444";
const sentimentColor = (s) => s === "Positive" ? "#22c55e" : s === "Neutral" ? "#f97316" : "#ef4444";
const scoreColor = (n) => n >= 80 ? "#22c55e" : n >= 50 ? "#f97316" : "#ef4444";

function WaveformBar({ active, index }) {
  return (
    <div
      className={`wave-bar ${active ? "active" : ""}`}
      style={{ animationDelay: `${index * 0.08}s` }}
    />
  );
}

function LiveCallCard({ call }) {
  return (
    <div className="live-call-card">
      <div className="live-badge">
        <span className="live-dot" />
        LIVE
      </div>
      <div className="live-contact">
        <div className="live-avatar">{call.contact[0]}</div>
        <div>
          <div className="live-name">{call.contact}</div>
          <div className="live-company">{call.company}</div>
        </div>
      </div>
      <div className="live-waveform">
        {Array.from({ length: 28 }).map((_, i) => (
          <WaveformBar key={i} active index={i} />
        ))}
      </div>
      <div className="live-metrics">
        <div className="live-metric">
          <span className="lm-label">Intent</span>
          <span className="lm-val" style={{ color: intentColor(call.intent) }}>{call.intent}</span>
        </div>
        <div className="live-metric">
          <span className="lm-label">Sentiment</span>
          <span className="lm-val" style={{ color: sentimentColor(call.sentiment) }}>{call.sentiment}</span>
        </div>
        <div className="live-metric">
          <span className="lm-label">Score</span>
          <span className="lm-val" style={{ color: scoreColor(call.score) }}>{call.score}</span>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [calls, setCalls] = useState(MOCK_CALLS);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [navActive, setNavActive] = useState("Dashboard");
  const liveCall = calls.find(c => c.status === "In Progress");

  const filtered = calls.filter(c => {
    const matchSearch = c.contact.toLowerCase().includes(search.toLowerCase()) ||
      c.company.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "All" || c.intent === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="dash-root">
      {/* Orbs */}
      <div className="dash-orb orb1" />
      <div className="dash-orb orb2" />
      <div className="dash-orb orb3" />

      {/* Sidebar */}
      <aside className={`dash-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-logo" onClick={() => navigate("/")}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
            <path d="M8 12c0-2.2 1.8-4 4-4s4 1.8 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <circle cx="12" cy="15" r="1.5" fill="currentColor"/>
          </svg>
          CallAI
        </div>

        <nav className="sidebar-nav">
          {["Dashboard", "Calls", "Analytics", "Contacts", "Settings"].map(item => (
            <button
              key={item}
              className={`sidebar-item ${navActive === item ? "active" : ""}`}
              onClick={() => setNavActive(item)}
            >
              <SidebarIcon name={item} />
              {item}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user">
            <div className="user-avatar">U</div>
            <div className="user-info">
              <div className="user-name">User</div>
              <div className="user-plan">Pro Plan</div>
            </div>
          </div>
          <button className="logout-btn" onClick={() => navigate("/login")}>
            Sign out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="dash-main">
        {/* Top bar */}
        <header className="dash-header">
          <button className="menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <span /><span /><span />
          </button>
          <div className="dash-title">
            <h1>Dashboard</h1>
            <span className="dash-subtitle">AI Cold Calling Overview</span>
          </div>
          <div className="header-actions">
            <button className="new-call-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 11.5 19.79 19.79 0 01.1 2.9 2 2 0 012.08 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
              </svg>
              New Call
            </button>
          </div>
        </header>

        <div className="dash-content">
          {/* Stats */}
          <div className="stats-grid">
            {STATS.map(s => (
              <div className="stat-card" key={s.label}>
                <div className="stat-label">{s.label}</div>
                <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
                <div className="stat-delta" style={{ color: s.color }}>{s.delta} this week</div>
              </div>
            ))}
          </div>

          <div className="dash-grid">
            {/* Live call */}
            <div className="dash-section live-section">
              <div className="section-header">
                <h2>Live Call</h2>
              </div>
              {liveCall ? <LiveCallCard call={liveCall} /> : (
                <div className="no-live">No active calls right now</div>
              )}
            </div>

            {/* Recent calls */}
            <div className="dash-section calls-section">
              <div className="section-header">
                <h2>Recent Calls</h2>
                <div className="section-controls">
                  <input
                    className="search-input"
                    placeholder="Search contact..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                  />
                  <div className="filter-tabs">
                    {["All", "High", "Medium", "Low"].map(f => (
                      <button
                        key={f}
                        className={`filter-tab ${filter === f ? "active" : ""}`}
                        onClick={() => setFilter(f)}
                      >
                        {f}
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
                {filtered.map(call => (
                  <div
                    key={call.id}
                    className={`table-row ${selected?.id === call.id ? "selected" : ""} ${call.status === "In Progress" ? "live-row" : ""}`}
                    onClick={() => setSelected(selected?.id === call.id ? null : call)}
                  >
                    <span className="col-contact">
                      <div className="row-avatar" style={{ background: `hsl(${call.id * 60}, 60%, 45%)` }}>
                        {call.contact[0]}
                      </div>
                      <div>
                        <div className="row-name">{call.contact}</div>
                        <div className="row-company">{call.company}</div>
                      </div>
                    </span>
                    <span className="col-duration">{call.duration}</span>
                    <span>
                      <span className="badge" style={{ background: intentColor(call.intent) + "22", color: intentColor(call.intent) }}>
                        {call.intent}
                      </span>
                    </span>
                    <span>
                      <span className="badge" style={{ background: sentimentColor(call.sentiment) + "22", color: sentimentColor(call.sentiment) }}>
                        {call.sentiment}
                      </span>
                    </span>
                    <span>
                      <div className="score-pill">
                        <div className="score-bar" style={{ width: `${call.score}%`, background: scoreColor(call.score) }} />
                        <span style={{ color: scoreColor(call.score) }}>{call.score}</span>
                      </div>
                    </span>
                    <span className="col-time">{call.time}</span>

                    {/* Expanded row */}
                    {selected?.id === call.id && (
                      <div className="row-expand">
                        <div className="expand-label">AI Summary</div>
                        <div className="expand-summary">{call.summary}</div>
                        <div className="expand-phone">📞 {call.phone}</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function SidebarIcon({ name }) {
  const icons = {
    Dashboard: <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />,
    Calls: <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 11.5 19.79 19.79 0 01.1 2.9 2 2 0 012.08 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />,
    Analytics: <><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></>,
    Contacts: <><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" /></>,
    Settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" /></>,
  };
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
}