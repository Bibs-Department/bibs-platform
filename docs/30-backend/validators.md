# validators

## Role

- reject bad input early
- keep API rules explicit
- stop invalid requests before services or MongoDB
- keep HTTP and business layers cleaner

## Validated inputs

- products
- orders
- customers
- Instagram webhook payloads
- manual replies
- handoffs

## Product checks

- required create fields
- numeric fields: price, stock
- URL fields: website URL, image URL
- arrays: tags, colors, keywords, aliases
- AI fields: `alternativeProductIds`

## Order checks

- `items` exists
- `items` is not empty
- item identity data exists
- quantity is valid
- price values are valid
- customer info exists when `customerId` is missing
- `source` is allowed
- `deliveryMethod` is allowed
- `status` is allowed

## Customer checks

- at least one real identifier exists
- allowed identifiers: `fullName`, `phone`, `instagramUserId`, `instagramUsername`

## Conversation checks

- webhook payload has thread id
- webhook payload has Instagram identity
- webhook payload has text or image
- manual reply has text or image
- reply sender/type values are valid
- optional AI confidence is between `0` and `1`

## Handoff checks

- customer id is valid
- conversation id is valid
- handoff reason is allowed
- status is allowed
- priority is allowed
- assignment and resolution admin ids are valid

## Error output

- validator errors return `400`
- error response can include top-level message
- error response can include validation errors array
