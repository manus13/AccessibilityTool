// const path = require("path");
// const fs = require("fs");
// const { spawn } = require("child_process");

// const MODEL_PATH = path.join(__dirname, "../ml/wcag_priority_model.pkl");

// exports.predictPriority = async (features) => {
//   return new Promise((resolve, reject) => {
//     const script = path.join(__dirname, "../ml/predict.py");

//     const proc = spawn("python", [script, MODEL_PATH, JSON.stringify(features)]);

//     let output = "";
//     proc.stdout.on("data", (data) => (output += data.toString()));
//     proc.stderr.on("data", (err) => console.error("ML Error:", err.toString()));
//     proc.on("close", () => {
//       try {
//         resolve(parseFloat(output.trim()));
//       } catch (e) {
//         reject(e);
//       }
//     });
//   });
// };
// services/mlModel.js
const { execFile } = require("child_process");
const path = require("path");

exports.predictPriority = (features) => {
  return new Promise((resolve, reject) => {
    const scriptPath = path.join(__dirname, "..", "ml", "predict.py");
    const args = [
      features.rule_id || "",
      features.severity || "",
      features.wcag_level || "",
      String(features.node_count || 1)
    ];

    console.log("Calling Python script:", scriptPath, args);

    execFile("python", [scriptPath, ...args], (error, stdout, stderr) => {
      if (error) {
        console.error("ML Error:", stderr || error.message);
        return resolve(0); // fallback
      }
      const parsed = parseFloat(stdout.trim());
      resolve(isNaN(parsed) ? 0 : parsed);
    });
  });
};
