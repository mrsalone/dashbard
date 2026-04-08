import { useState } from "react";

function AvailabilityChecker({ member }) {
  const [date, setDate] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const checkAvailability = () => {
    if (!date) return alert("Please select a date.");

    setLoading(true);
    setResult(null);
    setError(null);

    fetch("https://task.moraspirit.com/api/availability/check", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ msp_id: member.id, date }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("API request failed");
        return res.json();
      })
      .then((data) => {
        setResult(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  return (
    <div className="checker-panel">
      <h2>Check Availability</h2>
      <p>
        Selected: <strong>{member.name}</strong> — {member.role}
      </p>

      <div className="checker-controls">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <button onClick={checkAvailability} disabled={loading}>
          {loading ? "Checking..." : "Check"}
        </button>
      </div>

      {error && <p className="error">Error: {error}</p>}

      {result && (
        <div className={`result-box ${result.status}`}>
          <span className="status-dot" />
          <div>
            <strong>{result.status === "available" ? "Available ✅" : "Busy 🔴"}</strong>
            {result.reason && <p>{result.reason}</p>}
          </div>
        </div>
      )}
    </div>
  );
}

export default AvailabilityChecker;
