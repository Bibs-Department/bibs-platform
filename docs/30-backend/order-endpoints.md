# order-endpoints

## route group

- `/api/orders`

## scope

- order request logic
- no Stripe
- no automatic payment processing

## `POST /api/orders`

- create a new order request

sources:

- website checkout form
- Instagram AI flow
- admin manual entry

request body fields:

- customer name
- phone number
- address
- notes
- selected products
- total product price
- delivery method
- source: `website` or `instagram`

## `GET /api/orders`

- admin order list
- status filtering
- source filtering

filters:

- `status`
- `source`
- `dateFrom`
- `dateTo`

## `GET /api/orders/:id`

- full order detail view

## `PATCH /api/orders/:id/status`

- update order state in admin panel

statuses:

- `new`
- `contacted`
- `confirmed`
- `delivery_pending`
- `delivered`
- `cancelled`
