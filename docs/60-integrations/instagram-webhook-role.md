# instagram-webhook-role

## entry endpoint

- `GET /api/conversations/instagram/webhook`
- `POST /api/conversations/instagram/webhook`

## current runtime status

- GET endpoint verifies Meta webhook challenge
- POST endpoint accepts normalized payloads and Meta-style webhook envelopes
- text messages can trigger product search and bot reply generation
- image-only messages currently route to human handoff flow
- reply delivery uses the Meta integration when credentials are configured

## route role

- expose webhook endpoint
- run webhook validator
- forward request to controller

## controller role

- receive validated webhook payload
- call `processInstagramWebhook(req.body)`
- return JSON response
- forward errors to middleware

## service role

- find or create customer
- find or create conversation
- store incoming Instagram message
- build a reply plan from real product search data
- save bot reply into conversation history
- trigger buy-intent alert when needed
- create handoff when confidence is low or image matching is not supported yet
- update timestamps
- update AI-related fields

## model role

- persist conversation state
- persist message history
- persist handoff state
- persist buy-intent state

## integration role

- external providers stay in `integrations`
- Telegram sending stays outside conversation business logic

## related flows

- `conversation-endpoints`
- `request-route-layer`
- `request-service-layer`
- `buy-intent-flow`
