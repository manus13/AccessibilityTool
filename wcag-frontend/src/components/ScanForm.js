// ScanForm.js
import React, { useState } from "react";

function ScanForm({ onScan, loading }) {
  const [url, setUrl] = useState("http://127.0.0.1:8080/broken-form.html");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!onScan) {
      console.error("onScan prop not provided to ScanForm");
      return;
    }
    if (!url.trim()) return;
    onScan(url.trim());
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "1rem" }}>
      <input
        style={{ width: "80%", padding: "4px" }}
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Enter page URL to scan"
      />
      <button type="submit" disabled={loading} style={{ padding: "4px 12px" }}>
        {loading ? "Scanning..." : "Scan"}
      </button>
    </form>
  );
}

export default ScanForm;
