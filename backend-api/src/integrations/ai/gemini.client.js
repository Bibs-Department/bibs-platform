const GEMINI_API_BASE_URL = "https://generativelanguage.googleapis.com/v1beta/models";

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY || "";
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";

  return {
    provider: "gemini",
    enabled: Boolean(apiKey),
    apiKey,
    model,
    apiUrl: `${GEMINI_API_BASE_URL}/${model}:generateContent?key=${apiKey}`
  };
}

async function generateGeminiText(prompt) {
  const client = getGeminiClient();

  if (!client.enabled) {
    throw new Error("Gemini API key is not configured");
  }

  const response = await fetch(client.apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }]
    })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.error?.message || "Gemini API request failed");
  }

  return data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
}

async function analyzeGeminiImage(imageUrl, prompt) {
  const client = getGeminiClient();

  if (!client.enabled) {
    throw new Error("Gemini API key is not configured");
  }

  // Fetch image and convert to base64
  const imgResponse = await fetch(imageUrl, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    }
  });
  const buffer = await imgResponse.arrayBuffer();
  const base64Data = Buffer.from(buffer).toString("base64");
  const mimeType = imgResponse.headers.get("content-type") || "image/jpeg";

  const response = await fetch(client.apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{
        parts: [
          { text: prompt },
          { inlineData: { mimeType, data: base64Data } }
        ]
      }]
    })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.error?.message || "Gemini Image API request failed");
  }

  return data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
}

module.exports = {
  getGeminiClient,
  generateGeminiText,
  analyzeGeminiImage
};
