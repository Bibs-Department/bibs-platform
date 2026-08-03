# current-system-architecture

## architecture direction

- current simplified architecture is correct for MVP
- better than earlier heavier architecture

## why this direction fits

- solo builder
- need speed
- website is not live yet
- Instagram is already real sales channel
- Meta automation and API setup already cover part of bot side

## current MVP structure

- `backend-api`
- `store-web`
- `admin-web`
- `docs`
- `infrastructure`

## why this structure is best now

- simple enough for one developer
- supports real business flow
- keeps backend, store, and admin separate
- avoids heavy complexity too early
- leaves room to grow later

## intentionally skipped for now

- `worker-jobs`
- `packages/shared-*`
- separate custom `instagram-bot` codebase
- advanced queue systems
- enterprise-level monorepo setup

## small improvements worth keeping

- `services/` inside `backend-api`
- `config/` inside `backend-api`
- `lib/` inside `store-web`
- `lib/` inside `admin-web`
- `docs/` for project memory
