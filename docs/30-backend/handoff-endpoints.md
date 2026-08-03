# handoff-endpoints

## route group

- `/api/handoffs`

## `POST /api/handoffs`

- create handoff record
- use when AI cannot continue safely

triggers:

- `low_confidence`
- `customer_complaint`
- `delivery_issue`
- `unknown_product`
- `repeated_misunderstanding`

## `GET /api/handoffs`

- list unresolved human-needed cases

## `PATCH /api/handoffs/:id`

- mark handoff as resolved
- mark handoff as assigned

## notes

- handoff is escalation metadata
- handoff does not replace conversation storage
