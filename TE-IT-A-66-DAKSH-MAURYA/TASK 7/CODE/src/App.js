import React, { useState, useEffect } from "react";

function App() {
  const totalLectures = 40;
  const [attendedCount, setAttendedCount] = useState(30);
  const [statusMessage, setStatusMessage] = useState("");
  const [statusClass, setStatusClass] = useState("status-good");
  const [lastUpdated, setLastUpdated] = useState("");

  const percentage = ((attendedCount / totalLectures) * 100).toFixed(1);

  // useEffect triggers whenever attendedCount changes
  useEffect(() => {
    const pct = (attendedCount / totalLectures) * 100;

    if (pct >= 75) {
      setStatusMessage(`Eligible for Exam (${pct.toFixed(1)}% Attendance — Good Standing)`);
      setStatusClass("status-good");
    } else if (pct >= 60) {
      setStatusMessage(`Warning (${pct.toFixed(1)}% Attendance — Attend Next Lectures)`);
      setStatusClass("status-warn");
    } else {
      setStatusMessage(`Defaulter Risk (${pct.toFixed(1)}% Attendance — Below 60%)`);
      setStatusClass("status-low");
    }

    document.title = `Attendance: ${attendedCount}/${totalLectures} (${pct.toFixed(0)}%)`;
    setLastUpdated(new Date().toLocaleTimeString());
  }, [attendedCount]);

  const handleIncrement = () => {
    setAttendedCount((prev) => (prev < totalLectures ? prev + 1 : prev));
  };

  const handleDecrement = () => {
    setAttendedCount((prev) => (prev > 0 ? prev - 1 : 0));
  };

  const handleReset = () => {
    setAttendedCount(0);
  };

  return (
    <div className="counter-wrapper">
      <header className="counter-header">
        <span className="tag">Task 7 &bull; React Hooks (useState &amp; useEffect)</span>
        <h1>Student Attendance Counter</h1>
        <p>Subject: Web Programming (TE IT &bull; Semester V)</p>
      </header>

      <main className="counter-card">
        <div className="student-strip">
          <span>
            <strong>Student:</strong> Maurya Daksh R
          </span>
          <span>
            <strong>Roll No:</strong> 66
          </span>
        </div>

        <div className="count-circle">
          <span className="count-number">{attendedCount}</span>
          <span className="count-sub">out of {totalLectures} Lectures</span>
        </div>

        <div className={`status-box ${statusClass}`}>{statusMessage}</div>

        <div className="btn-group">
          <button className="btn btn-inc" onClick={handleIncrement}>
            + Mark Present
          </button>
          <button className="btn btn-dec" onClick={handleDecrement}>
            &minus; Mark Absent
          </button>
          <button className="btn btn-reset" onClick={handleReset}>
            Reset to 0
          </button>
        </div>

        <div className="effect-log">
          <strong>useEffect Sync:</strong> Attendance Percentage = <strong>{percentage}%</strong> | Last updated at <strong>{lastUpdated}</strong>
        </div>
      </main>

      <footer className="footer">
        Maurya Daksh R &bull; Roll No. 66 &bull; TE-IT-A
      </footer>
    </div>
  );
}

export default App;
