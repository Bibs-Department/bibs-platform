# buy-intent-rules

## business rules

- buy intent means customer reached buying stage
- human takes over at final commercial step
- father continues manually in Instagram

## architecture rules

- route receives and validates request
- controller forwards only
- service decides when to notify
- integration decides how to notify

## notification rules

- Telegram alert goes to father
- success sets `buyIntentStatus` to `father_notified`
- success saves `fatherNotifiedAt`

## refs

- `integrations`
- `conversations-and-handoffs-store`
- `father-notification-flow`
