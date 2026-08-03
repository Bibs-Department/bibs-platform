# what-is-already-built

## Backend

- Express backend structure exists
- MongoDB connection is configured
- controllers layer exists
- services layer exists
- models exist for products, customers, orders, conversations, handoffs
- validators exist for product, order, customer, conversation, handoff
- integrations exist for Telegram, Meta, Cloudinary, AI
- routes exist for product, order, customer, conversation, handoff, auth, upload, health

## Product and conversation flows

- product API is implemented
- customer and order API is implemented
- conversation API is implemented
- handoff API is implemented
- Instagram webhook verification endpoint exists
- Instagram text auto-reply baseline exists
- buy-intent endpoint is implemented
- Telegram buy-intent alert is implemented
- Telegram handoff alert base is implemented

## Admin

- admin-web exists
- admin dashboard pages exist
- conversations page exists
- handoffs page exists
- orders page exists
- products page exists
- admin UI can read live backend data
- buy-intent state is surfaced in admin UI

## Store

- store-web exists
- locale routes exist: `/az`, `/ru`, `/en`
- localized homepage exists
- product listing page exists
- product detail page exists
- catalog search UI exists
- catalog filters exist
- store reads live backend product data

## Search and AI preparation

- smarter product search logic exists
- alternative suggestion logic exists
- AI matching product fields were designed
- product model was extended for AI matching
- customer preferred language exists

## Documentation

- `docs/map.md` exists
- backend docs were modularized
- buy-intent docs were modularized
- request-layer docs were modularized
