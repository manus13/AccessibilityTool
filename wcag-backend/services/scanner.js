// const puppeteer = require("puppeteer");
// const { source: axeSource } = require("axe-core");
// const fs = require("fs");

// const { generateAltText } = require("./altTextGenerator");
// const { suggestBetterLabel } = require("./smartLabelSuggester");
// const { predictPriority } = require("./mlModel"); // Phase 3.3

// // 🔧 Launch system Chrome or fallback to bundled Chromium
// async function launchBrowser() {
//   const chromePaths = [
//     "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
//     "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe"
//   ];

//   let executablePath = null;
//   for (const path of chromePaths) {
//     if (fs.existsSync(path)) {
//       executablePath = path;
//       break;
//     }
//   }

//   try {
//     if (executablePath) {
//       console.log("[SCAN] Launching system Chrome:", executablePath);
//       return await puppeteer.launch({
//         headless: "new",
//         executablePath,
//         args: ["--no-sandbox", "--disable-setuid-sandbox"]
//       });
//     } else {
//       console.log("[SCAN] System Chrome not found → falling back to bundled Chromium");
//       return await puppeteer.launch({
//         headless: "new",
//         args: ["--no-sandbox", "--disable-setuid-sandbox"]
//       });
//     }
//   } catch (err) {
//     console.error("[SCAN] Browser launch failed:", err.message);
//     throw err;
//   }
// }

// exports.scan = async (targetUrl) => {
//   console.log("[SCAN] Starting scan for", targetUrl);
//   const browser = await launchBrowser();

//   try {
//     const page = await browser.newPage();
//     await page.goto(targetUrl, { waitUntil: "networkidle2", timeout: 60000 });

//     await page.addScriptTag({ content: axeSource });
//     const result = await page.evaluate(async () => await axe.run());

//     const violations = result.violations;

//     for (const violation of violations) {
//       for (const node of violation.nodes) {
//         const html = node?.html || "";

//         // ✅ AI-based alt text suggestion
//         if (violation.id === "image-alt") {
//           const srcMatch = html.match(/src=["']([^"']+)["']/);
//           if (srcMatch?.[1]) {
//             const imageUrl = new URL(srcMatch[1], targetUrl).href;
//             const altText = await generateAltText(imageUrl);
//             node.suggested_alt = altText;
//             console.log(`[SUGGESTION] Alt Text for ${imageUrl}: "${altText}"`);
//           }
//         }

//         // ✅ AI-based label suggestion (Gemini)
//         if (violation.id === "label" || violation.id === "label-title-only") {
//           let text = html.replace(/<[^>]*>/g, "").trim();
//           if (!text) {
//             const attrMatch = html.match(/(?:name|id|placeholder)=["']([^"']+)["']/i);
//             text = attrMatch?.[1] || "";
//           }

//           if (text) {
//             const labelSuggestion = await suggestBetterLabel(text);
//             node.suggested_label = labelSuggestion || "Add a descriptive label";
//             console.log(`[SUGGESTION] Label for "${text}": "${node.suggested_label}"`);
//           } else {
//             console.log(`[SUGGESTION] No usable text found in HTML:`, html);
//           }
//         }
//       }

//       // ✅ ML-based prioritization (Phase 3.3)
//       const severityMap = { critical: 3, serious: 2, moderate: 1, minor: 0 };
//       const severityScore = severityMap[violation.impact] || 0;

//       const features = {
//         severity_score: severityScore,
//         has_alt_text: violation.nodes?.some(n => n.suggested_alt) ? 1 : 0,
//         has_label_text: violation.nodes?.some(n => n.suggested_label) ? 1 : 0,
//         num_affected_elements: violation.nodes?.length || 1
//       };

//       try {
//         const predictedScore = await predictPriority(features);
//         violation.priority_score = predictedScore;
//         console.log(`[ML] Predicted Priority for ${violation.id}: ${predictedScore}`);
//       } catch (err) {
//         console.warn(`[ML] Prediction failed for ${violation.id}:`, err.message);
//         violation.priority_score = 0;
//       }
//     }

//     // 🔽 Sort by predicted priority
//     violations.sort((a, b) => b.priority_score - a.priority_score);

//     console.log("[SCAN] Violations processed with enrichment and prioritization.");
//     return result;

//   } finally {
//     try {
//       await browser.close();
//     } catch (e) {
//       console.warn("[SCAN] Browser close error (ignored):", e.message);
//     }
//   }
// };
const puppeteer = require("puppeteer");
const { source: axeSource } = require("axe-core");
const fs = require("fs");
const { generateAltText } = require("./altTextGenerator");
const { suggestBetterLabel } = require("./smartLabelSuggester");
const { predictPriority } = require("./mlModel");
const { simulateAssistiveExperience } = require("./simulateAssistiveExperience");

function extractLevelFromTags(tags = []) {
  if (tags.includes("wcag2a")) return "A";
  if (tags.includes("wcag2aa")) return "AA";
  if (tags.includes("wcag2aaa")) return "AAA";
  return "";
}

async function launchBrowser() {
  const chromePaths = [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe"
  ];

  for (const path of chromePaths) {
    if (fs.existsSync(path)) {
      return puppeteer.launch({
        headless: "new",
        executablePath: path,
        args: ["--no-sandbox", "--disable-setuid-sandbox"]
      });
    }
  }

  return puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });
}

exports.scan = async (targetUrl) => {
  console.log("[SCAN] Starting scan for", targetUrl);
  const browser = await launchBrowser();

  try {
    const page = await browser.newPage();
    console.log("[SCAN] Navigating to page...");
    await page.goto(targetUrl, { waitUntil: "networkidle2", timeout: 30000 });
    console.log("[SCAN] Page loaded, injecting axe...");
    await page.addScriptTag({ content: axeSource });

    const result = await page.evaluate(() => axe.run()); // ✅ safe evaluate
    const violations = result.violations || [];

    console.log(`[SCAN] ${violations.length} violations found.`);
    //simulationResults.logFilePath = logFilePath;

    for (const violation of violations) {
      console.log(`[SCAN] Processing rule: ${violation.id}`);

      for (const node of violation.nodes || []) {
        const html = node?.html || "";
        console.log(`[SCAN] Node HTML:`, html.slice(0, 80));

        // 🔹 Alt text suggestion
        if (violation.id === "image-alt") {
          console.log(`[ALT] Starting alt text generation`);
          try {
            const srcMatch = html.match(/src=["']([^"']+)["']/);
            if (srcMatch?.[1]) {
              const imageUrl = new URL(srcMatch[1], targetUrl).href;
              const altText = await generateAltText(imageUrl);
              node.suggested_alt = altText;
              console.log(`[SUGGESTION] Alt Text for ${imageUrl}: "${altText}"`);
            }
          } catch (e) {
            console.warn(`[ALT] Error:`, e.message);
          }
        }

        // 🔹 Label suggestion
        if (violation.id === "label" || violation.id === "label-title-only") {
          console.log(`[LABEL] Starting label suggestion`);
          try {
            let text = html.replace(/<[^>]*>/g, "").trim();
            if (!text) {
              const attrMatch = html.match(/(?:name|id|placeholder)=["']([^"']+)["']/i);
              text = attrMatch?.[1] || "";
            }

            if (text) {
              const labelSuggestion = await suggestBetterLabel(text);
              node.suggested_label = labelSuggestion || "Add a descriptive label";
              console.log(`[SUGGESTION] Label for "${text}": "${node.suggested_label}"`);
            }
          } catch (e) {
            console.warn(`[LABEL] Error:`, e.message);
          }
        }
      }

      // 🔹 ML-based priority (per violation, not per node)
      //   try {
      //     const predictedScore = await predictPriority({
      //       rule_id: violation.id,
      //       severity: violation.impact || "",
      //       wcag_level: extractLevelFromTags(violation.tags),
      //       node_count: violation.nodes?.length || 1
      //     });

      //     violation.priority_score = isNaN(predictedScore)
      //       ? 0
      //       : Math.round(predictedScore);

      //     console.log(`[ML] Predicted Priority for ${violation.id}: ${violation.priority_score}`);
      //   } catch (err) {
      //     console.warn(`[ML] Prediction failed for ${violation.id}:`, err.message);
      //     violation.priority_score = 0;
      //   }
      // }
      // ✅ ML-based prioritization with fallback
      try {
        const wcagLevel = extractLevelFromTags(violation.tags);

        const predictedScore = await predictPriority({
          rule_id: violation.id,
          severity: violation.impact || "moderate",
          wcag_level: wcagLevel || "A",
          node_count: violation.nodes?.length || 1

        });

        if (!isNaN(predictedScore) && predictedScore > 0) {
          violation.priority_score = Math.round(predictedScore);
          console.log(`[ML] Predicted Priority for ${violation.id}: ${violation.priority_score}`);
        } else {
          throw new Error("ML returned invalid score");
        }

      } catch (err) {
        console.warn(`[ML] Prediction failed or fallback triggered for ${violation.id}:`, err.message);

        // 🔁 Fallback: Heuristic scoring
        const severityMap = { critical: 3, serious: 2, moderate: 1, minor: 0 };
        const severityScore = severityMap[violation.impact] || 0;
        const nodeCount = violation.nodes?.length || 1;

        // Simple heuristic formula
        violation.priority_score = severityScore * 3 + Math.min(nodeCount, 5);
        console.log(`[Fallback] Heuristic Priority for ${violation.id}: ${violation.priority_score}`);
      }


    }
    // ---------------------------------------------------------
    // 🔹 Assistive Simulation (NVDA-like keyboard navigation)
    // ---------------------------------------------------------
    const pageHtml = await page.content();
    const simulationResults = simulateAssistiveExperience(pageHtml);

    // ---------- WRITE SIMULATION LOG FILE ----------
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const logFilePath = `./logs/simulation-${timestamp}.txt`;

    let logContent = `Assistive Technology Simulation Log\n`;
    logContent += `Target URL: ${targetUrl}\n`;
    logContent += `Timestamp: ${timestamp}\n\n`;

    logContent += `Keyboard Flow:\n`;
    simulationResults.keyboardFlow.forEach((line) => {
      logContent += `  ${line}\n`;
    });

    logContent += `\nWarnings:\n`;
    if (simulationResults.warnings.length === 0) {
      logContent += `  None\n`;
    } else {
      simulationResults.warnings.forEach((warn) => {
        logContent += `  ⚠️ ${warn}\n`;
      });
    }

    logContent += `\nSummary:\n`;
    logContent += `  Focusable elements: ${simulationResults.summary.focusableElements}\n`;
    logContent += `  Warnings: ${simulationResults.summary.warnings}\n`;
    logContent += `  Skip link found: ${simulationResults.summary.skipLinksFound}\n`;

    fs.writeFileSync(logFilePath, logContent, "utf-8");

    simulationResults.logFilePath = `/logs/${logFilePath.split("/").pop()}`;

    // Attach simulation results to output
    result.simulation = simulationResults;

    // ---------------------------------------------------------

    // 🔹 Sort violations by priority score
    violations.sort((a, b) => b.priority_score - a.priority_score);

    console.log("[SCAN] Violations processed with enrichment and prioritization.");
    return result;
  } finally {
    await browser.close().catch(() => {});
  }
};
