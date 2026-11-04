
import { useNavigate } from "react-router-dom";

export default function Settings() {
  const navigate = useNavigate();

  return (
    <div className="dash-content">
      <div>
        <h2 className="page-heading">Settings</h2>
        <p className="page-description">
          Manage your CallAI workspace.
        </p>
      </div>

      <section className="dash-section">
        <div className="section-header">
          <h2>Account Settings</h2>
        </div>

        <div className="page-content">
          <div className="page-panel">
            <h3>Account</h3>
            <p className="page-description">
              You are currently signed in to your CallAI workspace.
            </p>
          </div>

          <div className="page-panel">
            <h3>Application</h3>
            <p className="page-description">
              AI Cold Calling and Lead Management System
            </p>
          </div>

          <div className="page-panel">
            <h3>Session</h3>
            <p className="page-description">
              Sign out of your current session.
            </p>
            <button
              className="new-call-btn"
              style={{ marginTop: 16 }}
              onClick={() => {
                localStorage.removeItem("callai_token");
                navigate("/login", { replace: true });
              }}
            >
              Sign out
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
