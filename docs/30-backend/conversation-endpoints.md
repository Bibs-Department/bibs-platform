# conversation-endpoints

## route group

- `/api/conversations`

## `POST /api/conversations/instagram/webhook`

- receive Instagram webhook event
- verify webhook
- parse incoming message
- identify customer
- save message
- trigger AI processing

## `GET /api/conversations`

- list conversations for admin panel

filters:

- `status`
- `needsHandoff`
- `customerId`

## `GET /api/conversations/:id`

- show conversation detail

## `POST /api/conversations/:id/reply`

- save manual admin reply
- save manual human reply

## notes

- conversation routes are core to the Instagram-first workflow
