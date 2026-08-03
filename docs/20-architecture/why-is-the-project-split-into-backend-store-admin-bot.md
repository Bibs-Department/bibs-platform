# project-split

## current split

- `backend-api`
- `store-web`
- `admin-web`
- Instagram AI on top of backend data

## split meaning

- backend = source of truth
- store = customer-facing website
- admin = human operations panel
- AI = sales assistant on shared backend data

## why this split fits

- realistic for one developer
- fast to build
- aligned with Instagram-first business
- keeps human operations separate from customer UI
- avoids early microservice complexity
