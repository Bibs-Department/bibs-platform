# telegram-credentials

## env keys

- `TELEGRAM_ENABLED`
- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`
- `TELEGRAM_API_BASE_URL`

## required values

- bot token
- chat id

## bot token flow

1. open Telegram
2. search `@BotFather`
3. send `/newbot`
4. choose bot name
5. choose bot username
6. copy generated token

## chat id flow

1. open chat with the bot
2. send any message
3. call `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates`
4. find `message.chat.id`

## practical rule

- target account must message the bot at least once first

## after setup

1. restart backend
2. trigger handoff or buy-intent flow
3. Telegram alert should send

## current state

- real credentials were configured successfully
- real test message was sent successfully
