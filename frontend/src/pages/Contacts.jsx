
import { useDashboard } from "../components/DashboardContext";

export default function Contacts() {
  const { calls } = useDashboard();

  const contacts = Array.from(
    new Map(calls.map(call => [
      call.phone !== "—" ? call.phone : `${call.contact}-${call.company}`,
      call
    ])).values()
  );

  return (
    <div className="dash-content">
      <div>
        <h2 className="page-heading">Contacts & Leads</h2>
        <p className="page-description">
          Contacts collected from your available call records.
        </p>
      </div>

      <section className="dash-section">
        <div className="section-header">
          <h2>All Contacts ({contacts.length})</h2>
        </div>

        <div className="calls-table">
          <div className="table-head" style={{ gridTemplateColumns: "2fr 1.5fr 1.5fr 1fr" }}>
            <span>Name</span>
            <span>Company</span>
            <span>Phone</span>
            <span>Lead Score</span>
          </div>

          {contacts.map(contact => (
            <div className="table-row" key={contact.id} style={{ gridTemplateColumns: "2fr 1.5fr 1.5fr 1fr" }}>
              <span className="col-contact">
                <div className="row-avatar">{contact.contact[0]}</div>
                <span className="row-name">{contact.contact}</span>
              </span>
              <span>{contact.company}</span>
              <span>{contact.phone}</span>
              <strong>{contact.score}</strong>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
