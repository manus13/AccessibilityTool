// Combined Frontend + Backend Hook for Displaying AI Suggestions


// FRONTEND - ViolationTable.js
import React from "react";


const ViolationTable = ({ violations }) => {
  if (!Array.isArray(violations) || violations.length === 0) {
    return <p>No violations found.</p>;
  }


  return (
    <table border="1" cellPadding="10" cellSpacing="0">
      <thead>
        <tr>
          <th>Rule</th>
          <th>WCAG ID</th>
          <th>Level</th>
          <th>Severity</th>
          <th>Description</th>
          <th>Affected Elements</th>
          <th>Priority Score</th>
        </tr>
      </thead>
      <tbody>
        {violations.map((v, index) => (
          <tr key={index}>
            <td>{v.title}</td>
            <td>{v.wcag_id || "-"}</td>
            <td>{v.level || "-"}</td>
            <td>{v.severity}</td>
            <td>{v.description}</td>
            <td>
              <ul>
                {(v.affected_elements || []).map((el, i) => (
                  <li key={i}><code>{el}</code></li>
                ))}
              </ul>
              {v.suggested_alt && (
                <div style={{ color: "green", fontStyle: "italic", marginTop: "6px" }}>
                  Suggested Alt: "{v.suggested_alt}"
                </div>
              )}
              {v.suggested_label && (
                <div
                  style={{
                    marginTop: "4px",
                    fontStyle: "italic",
                    color: "blue",
                  }}
                >
                  Suggested Label: "{v.suggested_label}"
                </div>
              )}

            </td>
            <td>
              <strong>{v.priority_score?.toFixed(2)}</strong> {/* ✅ Priority shown */}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};


export default ViolationTable;