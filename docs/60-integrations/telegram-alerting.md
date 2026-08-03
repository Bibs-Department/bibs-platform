# telegram-alerting

## chosen channel

- `Telegram`

## why chosen

- simpler for internal alerts
- lower-cost or free for this use case
- easier than WhatsApp Business for MVP
- fits fast human follow-up

## current base

- env-based configuration
- enable/disable switch
- send messages through Telegram Bot API
- safe HTML formatting
- handoff alert message builder
- live alert sending works with real credentials

## current use cases

- handoff alerts
- buy-intent alerts
- manual follow-up alerts

## current behavior

1. handoff or buy-intent event happens
2. backend saves core business state
3. Telegram integration tries to send alert
4. failure does not break core backend flow

## message data

- customer name
- Instagram username
- phone
- reason
- priority
- conversation status
- summary
