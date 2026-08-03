# ai-provider-strategy

## required architecture

- provider-agnostic
- swappable
- cost-aware

## backend rule

- keep provider calls behind `integrations/ai`
- do not lock business logic to one provider

## why

- compare costs later
- switch models later
- replace provider later
- keep backend business logic stable

## current cost direction

- Use **Google Gemini 1.5 Flash** as primary free provider (Generous free tier).
- Use Groq/Llama as fallback for speed if needed.
- Reserve OpenAI for complex edge cases only.

## recommendation

- Standardize on Gemini for Azerbaijan language support and Vision features.
- Keep API calls behind `integrations/ai/gemini.client.js`.
- Monitor free tier quotas via Google AI Studio.
