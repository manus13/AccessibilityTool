const axios = require('axios');

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

exports.suggestBetterLabel = async (labelText) => {
  try {
    // const response = await axios.post(
    //   `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-pro:generateContent?key=${GEMINI_API_KEY}`,
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`,  
      {
        contents: [
          {
            parts: [
              {
                text: `Improve the accessibility of this label: "${labelText}". Respond only with the improved label, no explanations.`
              }
            ]
          }
        ]
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    const suggestion = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;
    return suggestion?.trim() || null;
  } catch (err) {
    if (err.response) {
      console.error("Gemini error:", err.response.status, err.response.statusText);
      console.error("Response data:", err.response.data);
    } else {
      console.error("Gemini label suggestion error:", err.message);
    }
    return null;
  }
};
