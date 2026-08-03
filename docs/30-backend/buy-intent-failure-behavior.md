# buy-intent-failure-behavior

## rules

- keep conversation stored if Telegram fails
- save buy-intent state before notification
- do not break main business flow on notification failure

## reason

- notification is operational
- conversation state is core data

## persisted first

- `buyIntentDetectedAt`
- `buyIntentSummary`
- `buyIntentStatus`
