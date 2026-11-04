import {
  createContext,
  useContext,
  useState,
  useEffect
} from "react";
const DashboardContext = createContext(null);

const API_URL = "http://localhost:8000/api/v1/calls";

const MOCK_CALLS = [
  {
    id: 1,
    contact: "Priya Sharma",
    company: "TechNova",
    phone: "+91 98200 11234",
    duration: "4:32",
    intent: "High",
    sentiment: "Positive",
    score: 87,
    status: "Completed",
    time: "2 min ago",
    summary: "Interested in enterprise plan, wants demo next week."
  },
  {
    id: 2,
    contact: "Rahul Mehta",
    company: "FinEdge",
    phone: "+91 99100 55678",
    duration: "2:15",
    intent: "Medium",
    sentiment: "Neutral",
    score: 61,
    status: "Completed",
    time: "18 min ago",
    summary: "Asked about pricing, not ready to commit yet."
  },
  {
    id: 3,
    contact: "Ananya Iyer",
    company: "GrowthStack",
    phone: "+91 97300 22345",
    duration: "6:48",
    intent: "High",
    sentiment: "Positive",
    score: 93,
    status: "Completed",
    time: "1 hr ago",
    summary: "Very interested, requested contract details."
  },
  {
    id: 4,
    contact: "Karan Patel",
    company: "BlueSky SaaS",
    phone: "+91 98700 44123",
    duration: "1:05",
    intent: "Low",
    sentiment: "Negative",
    score: 22,
    status: "Completed",
    time: "2 hr ago",
    summary: "Not interested, asked to be removed from list."
  },
  {
    id: 5,
    contact: "Sneha Nair",
    company: "Orbit Labs",
    phone: "+91 96500 33456",
    duration: "3:20",
    intent: "Medium",
    sentiment: "Positive",
    score: 74,
    status: "Completed",
    time: "3 hr ago",
    summary: "Open to follow-up call next Monday."
  },
  {
    id: 6,
    contact: "Vikram Joshi",
    company: "DataFlow",
    phone: "+91 99800 66789",
    duration: "5:10",
    intent: "High",
    sentiment: "Positive",
    score: 89,
    status: "In Progress",
    time: "Live",
    summary: "Discussing integration needs with IT team."
  }
];

const INTENT_LABEL = {
  pricing_query: "High",
  general_interest: "Medium",
  callback_request: "Medium",
  rejection: "Low",
  high: "High",
  medium: "Medium",
  low: "Low"
};

export function toRow(call) {
  const sentiment = String(call.sentiment || "neutral");
  const rawIntent = String(
    call.intent || "general_interest"
  ).toLowerCase();

  return {
    id: call._id || call.id || Date.now(),
    contact: call.contact || call.name || "Unknown Contact",
    company: call.company || "Unknown Company",
    phone: call.phone || "—",
    duration: call.duration || "—",
    intent: INTENT_LABEL[rawIntent] || "Medium",
    sentiment:
      sentiment.charAt(0).toUpperCase() +
      sentiment.slice(1).toLowerCase(),
    score: Math.max(
      0,
      Math.min(100, Number(call.score) || 0)
    ),
    status: "Completed",
    time: "Just now",
    summary: call.summary || call.transcript || "No summary available."
  };
}

const inputStyle = {
  width: "100%",
  boxSizing: "border-box",
  padding: "12px 14px",
  border: "1px solid #ddd",
  borderRadius: "8px",
  outline: "none",
  fontSize: "14px",
  color: "#222",
  background: "#fff"
};

export function DashboardProvider({ children }) {
  const [calls, setCalls] = useState([]);
  const [loadingCalls, setLoadingCalls] = useState(true);
  const [fetchError, setFetchError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [callForm, setCallForm] = useState({
    contact: "",
    company: "",
    phone: "",
    duration: "",
    transcript: ""
  });
  useEffect(() => {
  const fetchCalls = async () => {
    try {
      setLoadingCalls(true);
      setFetchError("");

      const response = await fetch(API_URL);
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to fetch calls");
      }

      const savedCalls = data.calls.map(toRow);
      setCalls(savedCalls);

    } catch (err) {
      console.error("Fetch calls error:", err);
      setFetchError(err.message);
    } finally {
      setLoadingCalls(false);
    }
  };

  fetchCalls();
}, []);

  const openNewCall = () => {
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  const closeNewCall = () => {
    if (!submitting) {
      setShowForm(false);
      setError("");
    }
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setCallForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${API_URL}/process`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(callForm)
      });

      const data = await response.json();

      if (!response.ok || !data.success || !data.call) {
        throw new Error(
          data.message || "Unable to process the call."
        );
      }

      const newCall = toRow(data.call);
      setCalls((previous) => [newCall, ...previous]);

      setCallForm({
        contact: "",
        company: "",
        phone: "",
        duration: "",
        transcript: ""
      });

      setShowForm(false);
      setSuccess("Call analyzed successfully!");
      window.setTimeout(() => setSuccess(""), 4000);
    } catch (err) {
      console.error("Call processing error:", err);
      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardContext.Provider
     value={{
  calls,
  setCalls,
  openNewCall,
  success,
  loadingCalls,
  fetchError
}}
    >
      {children}

      {showForm && (
        <div
          onClick={closeNewCall}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.65)",
            backdropFilter: "blur(5px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10000,
            padding: "20px"
          }}
        >
          <form
            onClick={(event) => event.stopPropagation()}
            onSubmit={handleSubmit}
            style={{
              background: "#fff",
              color: "#222",
              padding: "28px",
              borderRadius: "18px",
              width: "450px",
              maxWidth: "100%",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              maxHeight: "90vh",
              overflowY: "auto",
              boxShadow: "0 20px 60px rgba(0,0,0,0.3)"
            }}
          >
            <div>
              <h2 style={{ margin: "0 0 6px" }}>
                Create New Call
              </h2>
              <p style={{ color: "#777", fontSize: "13px", margin: 0 }}>
                Enter call details and let AI analyze the conversation.
              </p>
            </div>

            <input
              name="contact"
              placeholder="Contact Name"
              value={callForm.contact}
              onChange={handleFormChange}
              required
              disabled={submitting}
              style={inputStyle}
            />

            <input
              name="company"
              placeholder="Company Name"
              value={callForm.company}
              onChange={handleFormChange}
              required
              disabled={submitting}
              style={inputStyle}
            />

            <input
              name="phone"
              type="tel"
              placeholder="Phone Number"
              value={callForm.phone}
              onChange={handleFormChange}
              disabled={submitting}
              style={inputStyle}
            />

            <input
              name="duration"
              placeholder="Duration (e.g. 2:30)"
              value={callForm.duration}
              onChange={handleFormChange}
              disabled={submitting}
              style={inputStyle}
            />

            <textarea
              name="transcript"
              placeholder="Paste call transcript here..."
              value={callForm.transcript}
              onChange={handleFormChange}
              required
              rows={5}
              disabled={submitting}
              style={{
                ...inputStyle,
                resize: "vertical",
                fontFamily: "inherit"
              }}
            />

            {error && (
              <div
                role="alert"
                style={{
                  color: "#dc2626",
                  background: "#fee2e2",
                  padding: "12px",
                  borderRadius: "8px",
                  fontSize: "13px"
                }}
              >
                {error}
              </div>
            )}

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
                marginTop: "5px"
              }}
            >
              <button
                type="button"
                onClick={closeNewCall}
                disabled={submitting}
                style={{
                  padding: "11px 18px",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                  background: "#f5f5f5",
                  color: "#333",
                  cursor: "pointer"
                }}
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={submitting}
                style={{
                  padding: "11px 20px",
                  borderRadius: "8px",
                  border: "none",
                  background: submitting ? "#999" : "#7c3aed",
                  color: "#fff",
                  cursor: submitting ? "not-allowed" : "pointer",
                  fontWeight: "600"
                }}
              >
                {submitting ? "Analyzing..." : "Analyze Call"}
              </button>
            </div>
          </form>
        </div>
      )}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);

  if (!context) {
    throw new Error(
      "useDashboard must be used inside DashboardProvider"
    );
  }

  return context;
}