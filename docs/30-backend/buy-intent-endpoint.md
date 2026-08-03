# buy-intent-endpoint

## route

- `POST /api/conversations/:id/buy-intent`

## action

- mark conversation as buy intent
- save buy-intent summary
- trigger Telegram alert

## payload

- `summary`
- `productLinks`
- `productIds`
- `markHandled`

## pipeline

- validate payload
- call controller
- controller calls service
