// services/altTextGenerator.js

const axios = require("axios");
const https = require("https");

const AZURE_VISION_KEY = process.env.AZURE_VISION_KEY;
const AZURE_VISION_ENDPOINT = process.env.AZURE_VISION_ENDPOINT;

const httpsAgent = new https.Agent({ rejectUnauthorized: false }); // for corporate network

exports.generateAltText = async (imageUrl) => {
  try {
    // ⛔️ Skip local or invalid images
    if (
      imageUrl.startsWith("http://127.0.0.1") ||
      imageUrl.endsWith(".html") ||
      !imageUrl.match(/\.(jpeg|jpg|png|gif|bmp|webp)$/i)
    ) {
      console.warn(`[AZURE] Skipping local or invalid image: ${imageUrl}`);
      return null;
    }

    console.log(`[AZURE] Generating alt-text for: ${imageUrl}`);

    const response = await axios.post(
      `${AZURE_VISION_ENDPOINT}/vision/v3.2/analyze`,
      { url: imageUrl },
      {
        params: {
          visualFeatures: "Description",
          language: "en",
        },
        headers: {
          "Ocp-Apim-Subscription-Key": AZURE_VISION_KEY,
          "Content-Type": "application/json",
        },
        httpsAgent,
        timeout: 60000,
      }
    );

    const captions = response.data?.description?.captions;
    const generated = captions?.[0]?.text;

    if (generated) {
      console.log(`[AZURE] Alt text: "${generated}"`);
      return generated;
    } else {
      console.warn("[AZURE] No alt-text generated, returning fallback");
      return `Descriptive image`;
    }
  } catch (err) {
  console.error("[AZURE ERROR]", err.message);
  if (err.response) {
    console.error("[AZURE STATUS]", err.response.status, err.response.statusText);
    console.error("[AZURE RESPONSE BODY]", JSON.stringify(err.response.data, null, 2));
  } else {
    console.error("[AZURE RAW ERROR]", err);
  }
  return `Mock alt text for ${imageUrl.split("/").pop()}`;
}

};
