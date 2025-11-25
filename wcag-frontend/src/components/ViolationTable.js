// ViolationTable.js
import React from "react";

const ViolationTable = ({ violations }) => {
  if (!violations || violations.length === 0) {
    return <p>No violations found.</p>;
  }

  return (
    <table border="1" cellPadding="8" cellSpacing="0" style={{ width: "100%" }}>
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
        {violations.map((v, idx) => (
          <tr key={idx}>
            <td>{v.title}</td>
            <td>{v.wcag_id || "-"}</td>
            <td>{v.level || "-"}</td>
            <td>{v.severity}</td>
            <td>{v.description}</td>
            <td>
              <ul>
                {(v.affected_elements || []).map((el, i) => (
                  <li key={i}>
                    <code>{el}</code>
                    {v.rule_id === "image-alt" && v.suggested_alt && (
                      <div style={{ color: "green", fontStyle: "italic" }}>
                        Suggested Alt: "{v.suggested_alt}"
                      </div>
                    )}
                    {v.rule_id === "label" && v.suggested_label && (
                      <div style={{ color: "green", fontStyle: "italic" }}>
                        Suggested Label: "{v.suggested_label}"
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </td>
            <td>{v.priority_score ?? "-"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ViolationTable;
