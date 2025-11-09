const wcagMap = require("./wcagMap.json");


function enrichViolations(results) {
  if (!results || !Array.isArray(results.violations)) {
    return [];
  }


  return results.violations.map((v) => {
    return {
      rule_id: v.id,
      wcag_id: extractWcagId(v.tags),
      level: extractConformanceLevel(v.tags),
      severity: v.impact || "unknown",
      title: v.help || v.id,
      description: v.description || "",
      affected_elements: v.nodes.map((n) => n.target.join(", ")),
      suggested_alt: v.nodes?.[0]?.suggested_alt || null,
      suggested_label: v.nodes?.[0]?.suggested_label || null,
      priority_score: v.priority_score || 0
    };
  });
}


function extractWcagId(tags = []) {
  const wcagTag = tags.find((t) => t.startsWith("wcag"));
  return wcagTag ? wcagTag.replace("wcag", "WCAG ") : "";
}


function extractConformanceLevel(tags = []) {
  if (tags.includes("wcag2a")) return "A";
  if (tags.includes("wcag2aa")) return "AA";
  if (tags.includes("wcag2aaa")) return "AAA";
  return "";
}


module.exports = enrichViolations;