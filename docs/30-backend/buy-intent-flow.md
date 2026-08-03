# buy-intent-flow

## sequence

1. conversation exists in MongoDB
2. endpoint is called
3. payload is validated
4. service loads conversation
5. service saves buy-intent state
6. service calls Telegram integration
7. Telegram sends message
8. conversation becomes `father_notified` on success

## service actions

- update buy-intent fields
- optionally store matched product ids
- call `notifyBuyIntentDetected`
- save notification result

## Telegram message content

- customer name
- Instagram username
- phone
- conversation status
- summary
- product links

## refs

- `telegram-alerting`
- `request-flow`
- `admin-live-data`
