import React from "react";

export default function DownloadSimulationLog() {

  const downloadFile = () => {
    window.location.href = "http://localhost:5000/download-simulation-log";
  };

  return (
    <button
      onClick={downloadFile}
      style={{
        backgroundColor: "#4CAF50",
        color: "white",
        padding: "10px 20px",
        marginTop: "10px",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer"
      }}
    >
      Download Simulation Log
    </button>
  );
}
