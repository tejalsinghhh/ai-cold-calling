
import { useDashboard } from "../components/DashboardContext";

const stats = [
  { label: "Total Calls", color: "#f97316" },
  { label: "Average Lead Score", color: "#8b5cf6" },
  { label: "Positive Sentiment", color: "#22c55e" },
  { label: "High Intent", color: "#3b82f6" }
];

export default function Dashboard() {
  const { calls } = useDashboard();

  const completed = calls.filter(c => c.status === "Completed");
  const average = completed.length
    ? Math.round(completed.reduce((sum, c) => sum + c.score, 0) / completed.length)
    : 0;

  const positive = completed.length
    ? Math.round(completed.filter(c => c.sentiment === "Positive").length / completed.length * 100)
    : 0;

  const highIntent = completed.length
    ? Math.round(completed.filter(c => c.intent === "High").length / completed.length * 100)
    : 0;

  const values = [
    calls.length,
    average,
    `${positive}%`,
    `${highIntent}%`
  ];

  return (
    <div className="dash-content">
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div className="stat-card" key={stat.label}>
            <div className="stat-label">{stat.label}</div>
            <div className="stat-value" style={{ color: stat.color }}>
              {values[index]}
            </div>
            <div className="stat-delta">Based on available calls</div>
          </div>
        ))}
      </div>

      <div className="dash-section">
        <div className="section-header">
          <h2>Recent Calls</h2>
          <span>{calls.length} records</span>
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

          {calls.length ? calls.slice(0, 8).map(call => (
            <div className="table-row" key={call.id}>
              <span className="col-contact">
                <div className="row-avatar">
                  {call.contact?.[0] || "?"}
                </div>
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
            <div className="no-live">No calls available yet.</div>
          )}
        </div>
      </div>
    </div>
  );
}
