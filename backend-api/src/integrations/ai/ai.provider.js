const { generateGeminiText, analyzeGeminiImage } = require("./gemini.client");

async function generateAiText(prompt, options = {}) {
  const provider = process.env.AI_PROVIDER || "gemini";

  switch (provider.toLowerCase()) {
    case "gemini":
      return generateGeminiText(prompt);
    default:
      return generateGeminiText(prompt);
  }
}

async function analyzeAiImage(imageUrl, prompt) {
  const provider = process.env.AI_PROVIDER || "gemini";

  switch (provider.toLowerCase()) {
    case "gemini":
      return analyzeGeminiImage(imageUrl, prompt);
    default:
      return analyzeGeminiImage(imageUrl, prompt);
  }
}

module.exports = {
  generateAiText,
  analyzeAiImage
};
