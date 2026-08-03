const OpenAI = require('openai');

let openai = null;

function getOpenAiClient() {
  if (!openai) {
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key') {
      console.warn('OPENAI_API_KEY is not set or using placeholder. AI features will not work.');
      return null;
    }
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }
  return openai;
}

async function generateResponse(prompt, systemPrompt = 'You are a helpful assistant for Bibs Azerbaijan, a baby products store.') {
  const client = getOpenAiClient();
  if (!client) return 'Sistem hazır deyil. Zəhmət olmasa bir az sonra təkrar yoxlayın.';

  try {
    const response = await client.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: prompt }
      ],
      max_tokens: 200
    });
    return response.choices[0].message.content;
  } catch (error) {
    console.error('OpenAI Error:', error);
    return 'Bağışlayın, hazırda cavab verə bilmirəm.';
  }
}

module.exports = {
  getOpenAiClient,
  generateResponse
};
