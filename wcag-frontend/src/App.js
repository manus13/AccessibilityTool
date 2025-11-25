// // export default App;
// import React from 'react';
// import Home from './pages/Home';

// function App() {
//   return <Home />;
// }

// export default App;
// App.js
import React, { useState } from "react";
import ScanForm from "./components/ScanForm";
import ResultsPanel from "./components/ResultsPanel";
import ViolationTable from "./components/ViolationTable";

function App() {
  const [violations, setViolations] = useState([]);
  const [summary, setSummary] = useState(null);
  const [simLogPath, setSimLogPath] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleScan = async (url) => {
    try {
      setLoading(true);
      setError("");
      setViolations([]);
      setSummary(null);
      setSimLogPath(null);

      const res = await fetch("http://localhost:5000/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Backend error ${res.status}: ${text}`);
      }

      const data = await res.json();

      const v = data.violations || [];
      setViolations(v);

      setSummary(
        data.summary || {
          url,
          totalViolations: v.length,
        }
      );

      setSimLogPath(data.simulationLogPath || null);
    } catch (e) {
      console.error(e);
      setError(e.message || "Scan failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h1>WCAG 2.2 Accessibility Scanner</h1>

      <ScanForm onScan={handleScan} loading={loading} />

      <ResultsPanel
        summary={summary}
        simLogPath={simLogPath}
        error={error}
        loading={loading}
      />

      <ViolationTable violations={violations} />
    </div>
  );
}

export default App;

