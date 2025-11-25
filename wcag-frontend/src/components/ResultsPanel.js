// ResultsPanel.js
import React from "react";

const ResultsPanel = ({ summary, simLogPath, error, loading }) => {
  if (loading) {
    return <p>Scanning… please wait.</p>;
  }

  if (error) {
    return (
      <div style={{ color: "red", marginBottom: "1rem" }}>
        <strong>Error:</strong> {error}
      </div>
    );
  }

  if (!summary) {
    return <p>No results yet.</p>;
  }

  const handleDownloadLog = () => {
    if (!simLogPath) return;

    // backend exposes /logs folder
    const url = `http://localhost:5000${simLogPath}`;

    const a = document.createElement("a");
    a.href = url;
    a.download = simLogPath.split("/").pop();
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <div style={{ marginBottom: "1.5rem" }}>
      <h2>Scan Summary</h2>

      <p>
        <strong>URL:</strong> {summary.url}
      </p>
      <p>
        <strong>Total Violations:</strong> {summary.totalViolations}
      </p>

      {simLogPath && (
        <button
          onClick={handleDownloadLog}
          style={{
            padding: "6px 14px",
            backgroundColor: "#28a745",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            marginTop: "10px"
          }}
        >
          Download Simulation Log
        </button>
      )}
    </div>
  );
};

export default ResultsPanel;
