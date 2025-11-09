const axios = require("axios");
require("dotenv").config();

(async () => {
  const model = process.env.HF_MODEL || "Salesforce/blip-image-captioning-base";
  const token = process.env.HF_API_KEY;
  const url = `https://api-inference.huggingface.co/models/${model}`;
  try {
    const r = await axios.post(
      url,
      { inputs: "https://upload.wikimedia.org/wikipedia/commons/4/47/PNG_transparency_demonstration_1.png" },
      {
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", Accept: "application/json" },
        timeout: 60000,
        maxRedirects: 5,
        validateStatus: () => true, // let us inspect any status
      }
    );
    console.log("status:", r.status);
    console.log("server:", r.headers?.server);
    console.log("via:", r.headers?.via);
    console.log("data:", r.data);
  } catch (e) {
    console.error("caught:", e.message);
  }
})();
