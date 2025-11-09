// controllers/scanController.js
const { scan } = require("../services/scanner");
const enrichViolations = require("../utils/enrichViolations");
const { generateAltText } = require("../services/altTextGenerator");


/**
 * POST /scan
 * Body: { url: "http://..." }
 */
exports.scan = async (req, res, next) => {
  try {
    const { url } = req.body;
    if (!url) {
      return res.status(400).json({ error: "Missing 'url' in body" });
    }

    console.log("[SCAN] Starting scan for:", url);

    // 1. Run accessibility scan
    const rawResults = await scan(url);
    const enrichedViolations = enrichViolations(rawResults);

    // 2. Try alt-text generation (non-blocking)
    let altText = null;
    try {
      altText = await generateAltText(url);
    } catch (e) {
      console.warn("[ALT] generation failed:", e.message);
    }
    console.log("[SCAN] Final violations with scores:", enrichedViolations);

    // 3. Respond with results
    res.json({
      violations: enrichedViolations || [],
      altText,
    });
    
  } catch (err) {
    console.error("[SCAN ERROR]", err);
    next(err); // Pass to global error handler in app.js
  }
};
