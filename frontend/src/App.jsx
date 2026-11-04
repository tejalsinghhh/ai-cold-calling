import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import DashboardLayout from "./components/DashboardLayout";
import { DashboardProvider } from "./components/DashboardContext";

import Dashboard from "./pages/Dashboard";
import Calls from "./pages/Calls";
import Analytics from "./pages/Analytics";
import Contacts from "./pages/Contacts";
import Settings from "./pages/Settings";

function PrivateRoute({ children }) {
  const isLoggedIn = localStorage.getItem("callai_token");
  return isLoggedIn ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <DashboardProvider>
                <DashboardLayout />
              </DashboardProvider>
            </PrivateRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="calls" element={<Calls />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="contacts" element={<Contacts />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
