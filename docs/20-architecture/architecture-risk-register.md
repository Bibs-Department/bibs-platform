# architecture-risk-register

## purpose

This document turns the architecture risk list into a repo-aware action plan.

The project is still MVP-shaped, so not every enterprise concern should be implemented immediately. The right approach is:

- keep the current product flow moving
- close risks that can break real Instagram/admin/store usage
- defer heavy platform work until clear scale triggers appear

## current repo baseline

Already present:

- `backend-api/src/modules/*` uses a vertical module shape with `application`, `domain`, `infrastructure`, and `interface`
- request validation exists through module validators and `src/shared/validation.helpers.js`
- MongoDB indexes exist in product, customer, order, conversation, and handoff models
- auth middleware exists for admin-only routes
- Nginx reverse proxy config exists under `infrastructure/nginx`
- Cloudinary integration exists for media storage direction
- Helmet is enabled for baseline HTTP security headers
- request IDs and structured Pino/Pino HTTP logging are enabled
- API, auth, and Instagram webhook rate limit middleware exists
- Meta webhook signature validation is enforced for Meta webhook envelopes
- webhook event idempotency storage exists with duplicate detection and failed-event retry
- a minimal Jest/Supertest API safety test suite exists
- docs are already split by backend, data, frontend, integrations, roadmap, and architecture

Still missing or incomplete:

- package-based workspace for shared code
- background queue and retry system
- AI workload separation from API runtime
- metrics and deeper observability
- deeper security hardening and production secret hygiene
- CI/CD and broader automated tests for business flows
- environment and secret separation
- production-grade Docker healthchecks and compose profiles

## p0 before real production traffic

These should be handled before the Instagram AI loop receives meaningful public traffic.

1. Webhook safety

- Meta webhook signature validation is now present.
- Webhook event idempotency is now present.
- Add retry handling with a dead-letter path.
- Add request rate limiting on webhook and auth endpoints.

2. Queue system

- Add Redis plus BullMQ.
- Start with `webhook-processing`, `ai-processing`, and `notifications`.
- Keep API requests short: validate, persist minimal event, enqueue work, return fast.

3. AI workload isolation

- First step: move AI calls behind queue workers inside the same repo.
- Later step: split to `services/ai-service` only when independent scaling is needed.
- Avoid synchronous Gemini/OpenAI calls inside webhook request handling.

4. Logging and error visibility

- Structured Pino logging and request IDs are now present.
- Log webhook event ID, conversation ID, customer ID, provider latency, and queue job ID.

5. Security hardening

- Helmet is now enabled.
- Tighten CORS for production.
- Basic in-memory rate limits are now present.
- Add Redis-backed rate limits before multi-instance deployment.
- Review admin cookie settings for production domain, HTTPS, and expiration.
- Keep secrets out of committed files and production shells.

6. Tests for critical flows

- A minimal Jest/Supertest safety suite is now present.
- Add Supertest coverage for health, auth, product search, buy intent, and webhook entry.
- Add focused unit tests for search ranking and conversation message mapping.

## p1 after MVP stabilizes

These reduce maintenance pain once the system is used regularly.

1. Workspace packages

- Introduce a package manager workspace.
- Move root `shared/` into `packages/shared`.
- Add `packages/types` only when repeated contracts become noisy.
- Add `packages/ui` only when admin and store duplicate real components.

2. Environment separation

- Add `.env.example` as the only committed env reference.
- Use `.env.dev`, `.env.staging`, and `.env.prod` locally/deployment-side.
- Later add Doppler, Vault, or cloud secret manager.

3. Docker production shape

- Split dev/prod compose files.
- Add healthchecks.
- Add explicit restart policy.
- Use multi-stage Dockerfiles when frontend containers are added.
- Add Redis and worker services to compose.

4. Frontend state conventions

- Use TanStack Query for server state once repeated fetching/cache invalidation appears.
- Use Zustand only for local cross-page UI state that is not server-owned.

5. Observability

- Add `/api/health` readiness details carefully, without leaking secrets.
- Add Prometheus metrics when there are multiple services or real latency questions.
- Add OpenTelemetry after queue/workers are in place.

## p2 scale triggers

These are real architecture concerns, but they should wait for clearer pressure.

1. Separate services

- Split `services/ai-service` when AI latency or memory pressure harms API reliability.
- Split workers before splitting HTTP services.

2. Multi-tenant support

- Add tenant isolation only when more than one store/account is real.
- Prepare by avoiding hardcoded single-business assumptions in new schemas.

3. Search engine

- Start with Mongo indexes and current ranking logic.
- Add Meilisearch or Elasticsearch when conversation/order/product search becomes slow or fuzzy search quality matters.

4. Analytics pipeline

- Start with simple event records if needed.
- Add PostHog for product behavior analytics.
- Add ClickHouse/Kafka only when event volume and reporting needs justify it.

5. Infrastructure as Code

- Add Terraform/Pulumi after deployment topology stabilizes.
- For a single VPS, documented scripts plus compose may be enough for MVP.

6. Websocket/event system

- Add Socket.IO and Redis Pub/Sub when live dashboard or realtime chat is required.

## risk status table

| Area | Current status | Priority | Recommended next move |
| --- | --- | --- | --- |
| Backend monolith | Partly mitigated by vertical modules | P1 | Keep module boundaries; avoid cross-module imports except services/repositories |
| Shared folder | Plain folder | P1 | Convert to workspace package after contracts repeat |
| Queue system | Missing | P0 | Add Redis + BullMQ for webhook, AI, notifications |
| AI layer | Inside backend runtime | P0 | Move AI execution to worker queue first |
| API gateway | Nginx exists | P1 | Add rate limits, request IDs, tighter proxy config |
| Logging | Basic structured logger present | P1 | Add domain-specific webhook/AI/queue fields |
| Monitoring | Missing | P1 | Add basic health/readiness, then metrics |
| Docker | Basic compose and Dockerfile | P1 | Add healthchecks, dev/prod split, Redis/worker services |
| Environment separation | Weak | P0 | Add env separation policy and deployment-specific secrets |
| Validation | Present, custom middleware | P1 | Keep custom validation or migrate to Zod when schemas grow |
| Rate limiting | Basic in-memory limits present | P1 | Move limiter state to Redis before horizontal scaling |
| Caching | Missing | P2 | Add Redis cache only for hot reads or expensive AI/search results |
| File storage | Cloudinary integration exists | P1 | Ensure uploads never depend on local container storage |
| Auth | Admin cookie/session exists, limited RBAC | P1 | Add refresh/session invalidation only when user roles expand |
| Frontend state | Simple hooks/API modules | P1 | Add TanStack Query when cache duplication appears |
| CI/CD | Missing | P0 | Add GitHub Actions for install/test/build |
| Tests | Minimal safety suite present | P0 | Add API tests around critical business flows |
| Security | Partial | P0 | Add secret hygiene and production checks |
| Database | Mongoose models and indexes exist | P1 | Add migration/index policy and backup plan |
| Webhook retry | Idempotency model exists; queue retry missing | P0 | Queue retry + dead-letter queue |
| Conversation scale | Basic persistence | P2 | Add message chunking/archive when histories grow |
| Multi-tenant | Missing | P2 | Add only when multiple stores are planned |
| IaC | Missing | P2 | Add after deployment shape stabilizes |
| Secrets management | `.env` based | P0 | Separate envs now; managed secrets later |
| UI package | Missing | P2 | Add when admin/store duplicate components |
| Realtime events | Missing | P2 | Add Socket.IO when live workflows need it |
| Search architecture | Mongo/custom ranking | P2 | Add search engine when current search is insufficient |
| Analytics | Missing | P2 | Start small before event streaming |
| Deployment topology | Basic VPS/container direction | P1 | Document prod topology and worker separation |
| Backups | Not visible | P0 | Add automated DB backups and restore test notes |

## recommended implementation order

1. Add queue-based retry and dead-letter handling for webhook/AI/notification jobs.
2. Add tests for current critical endpoints.
3. Add Redis and BullMQ with webhook/AI/notification queues.
4. Move Instagram AI processing out of synchronous request handling.
5. Add CI build/test workflow.
6. Split env files and document secret rules.
7. Improve Docker compose with healthchecks and worker services.
8. Convert `shared/` to workspace package only after the queue/API contracts settle.

## decision rule

Do not split services just because the risk exists. Split when one of these becomes true:

- AI traffic slows normal API requests
- workers need different CPU/memory scaling
- deployment restarts are hurting active usage
- multiple developers repeatedly conflict in the same backend areas
- shared contracts are duplicated in more than two apps
