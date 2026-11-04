
import { useState } from "react";
import {
  NavLink,
  Outlet,
  useLocation,
  useNavigate
} from "react-router-dom";
import "../pages/Dashboard.css";
import { useDashboard } from "./DashboardContext";

const navigation = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Calls", path: "/dashboard/calls" },
  { label: "Analytics", path: "/dashboard/analytics" },
  { label: "Contacts", path: "/dashboard/contacts" },
  { label: "Settings", path: "/dashboard/settings" }
];

const icons = {
  Dashboard: (
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
  ),
  Calls: (
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 11.5 19.79 19.79 0 01.1 2.9 2 2 0 012.08 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
  ),
  Analytics: (
    <>
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </>
  ),
  Contacts: (
    <>
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87" />
      <path d="M16 3.13a4 4 0 010 7.75" />
    </>
  ),
  Settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 01-1.51 0z" />
    </>
  )
};

function SidebarIcon({ name }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[name]}
    </svg>
  );
}

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { openNewCall, success } = useDashboard();

  const activePage =
    navigation.find((item) => item.path === location.pathname)?.label ||
    "Dashboard";

  const descriptions = {
    Dashboard: "AI Cold Calling Overview",
    Calls: "View and manage your call history",
    Analytics: "Track your calling performance",
    Contacts: "Manage your leads and contacts",
    Settings: "Manage your account preferences"
  };

  const handleLogout = () => {
    localStorage.removeItem("callai_token");
    navigate("/login", { replace: true });
  };

  return (
    <div className="dash-root">
      <div className="dash-orb orb1" />
      <div className="dash-orb orb2" />
      <div className="dash-orb orb3" />

      <aside className={`dash-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div
          className="sidebar-logo"
          onClick={() => navigate("/dashboard")}
          role="button"
          tabIndex={0}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
            <path d="M8 12c0-2.2 1.8-4 4-4s4 1.8 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <circle cx="12" cy="15" r="1.5" fill="currentColor" />
          </svg>
          CallAI
        </div>

        <nav className="sidebar-nav">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/dashboard"}
              className={({ isActive }) =>
                `sidebar-item ${isActive ? "active" : ""}`
              }
              onClick={() => setSidebarOpen(false)}
            >
              <SidebarIcon name={item.label} />
              {item.label}
            </NavLink>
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
          <button className="logout-btn" onClick={handleLogout}>
            Sign out
          </button>
        </div>
      </aside>

      <main className="dash-main">
        <header className="dash-header">
          <button
            className="menu-toggle"
            onClick={() => setSidebarOpen((previous) => !previous)}
            aria-label="Toggle navigation"
          >
            <span />
            <span />
            <span />
          </button>

          <div className="dash-title">
            <h1>{activePage}</h1>
            <span className="dash-subtitle">
              {descriptions[activePage]}
            </span>
          </div>

          <button className="new-call-btn" onClick={openNewCall}>
            <span>＋</span>
            New Call
          </button>
        </header>

        {success && (
          <div
            role="status"
            style={{
              margin: "16px 32px 0",
              padding: "12px 16px",
              background: "#dcfce7",
              color: "#166534",
              borderRadius: "8px",
              fontSize: "14px"
            }}
          >
            {success}
          </div>
        )}

        <Outlet />
      </main>
    </div>
  );
}
