# conversations-and-handoffs-store

## `conversations`

purpose:

- store Instagram DM history
- store AI metadata
- store handoff state
- store buy-intent state

keys:

- `customerId`
- `channel`
- `instagramThreadId`
- `status`
- `needsHandoff`
- `lastMessageAt`
- `messages`
- `lastMatchedProductIds`
- `lastAiConfidence`
- `lastAiIntent`
- `buyIntentStatus`
- `buyIntentDetectedAt`
- `buyIntentSummary`
- `fatherNotifiedAt`

embedded message keys:

- `sender`
- `type`
- `text`
- `imageUrl`
- `matchedProductIds`
- `aiConfidence`
- `createdAt`

## `handoffs`

purpose:

- track cases where AI could not continue safely

keys:

- `customerId`
- `conversationId`
- `reason`
- `status`
- `priority`
- `summary`
- `assignedTo`
- `resolvedBy`
- `resolvedNote`

reason values:

- `low_confidence`
- `delivery_issue`
- `customer_complaint`
- `unknown_product`
- `manual_followup`

status values:

- `open`
- `in_progress`
- `resolved`

## rule

- conversation stores the full story
- handoff stores escalation metadata
