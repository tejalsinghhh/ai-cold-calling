
import { useDashboard } from "../components/DashboardContext";

export default function Analytics() {
  const { calls } = useDashboard();

  const completed = calls.filter(c => c.status === "Completed");
  const positive = completed.filter(c => c.sentiment === "Positive").length;
  const high = completed.filter(c => c.intent === "High").length;
  const average = completed.length
    ? Math.round(completed.reduce((sum, c) => sum + c.score, 0) / completed.length)
    : 0;

  const metrics = [
    ["Total Calls", calls.length],
    ["Completed Calls", completed.length],
    ["Positive Conversations", positive],
    ["High Intent Leads", high],
    ["Average Lead Score", average]
  ];

  return (
    <div className="dash-content">
      <div>
        <h2 className="page-heading">Call Analytics</h2>
        <p className="page-description">
          Performance metrics calculated from the currently available call records.
        </p>
      </div>

      <div className="stats-grid">
        {metrics.map(([label, value]) => (
          <div className="stat-card" key={label}>
            <div className="stat-label">{label}</div>
            <div className="stat-value">{value}</div>
          </div>
        ))}
      </div>

      <section className="dash-section">
        <div className="section-header">
          <h2>Sentiment Distribution</h2>
        </div>
        <div className="page-content">
          {["Positive", "Neutral", "Negative"].map(sentiment => {
            const count = completed.filter(c => c.sentiment === sentiment).length;
            const percent = completed.length
              ? Math.round(count / completed.length * 100)
              : 0;

            return (
              <div key={sentiment}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <strong>{sentiment}</strong>
                  <span>{count} ({percent}%)</span>
                </div>
                <div style={{ height: 9, background: "#e4e4e7", borderRadius: 10, overflow: "hidden" }}>
                  <div style={{ width: `${percent}%`, height: "100%", background: sentiment === "Positive" ? "#22c55e" : sentiment === "Neutral" ? "#f97316" : "#ef4444" }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
