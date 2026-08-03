# atlas-troubleshooting-summary

## initial setup direction

- root `.env.example` added practical defaults
- backend DB helper reads `MONGODB_URI`
- seed script uses shared DB helper

## early issues

- Atlas reachable but authentication failed
- likely causes:
- wrong username
- wrong password
- password encoding issue

## credential recovery path

1. open Atlas
2. go to `Database & Network Access`
3. open `Database Access`
4. reset or update DB user password
5. update local `.env`
6. retry seed

## later issue

- auth started working
- TLS / SSL internal alert appeared during write operations

## diagnostics

- Compass failed with TLS error
- `mongosh` succeeded with `ping`
- meaning:
- credentials valid
- cluster reachable
- issue was client/runtime-specific, not general Atlas outage

## package step

- Mongo-related packages were upgraded
- TLS write-path issue still remained in Node runtime path

## final resolution

- switched to a new working Atlas cluster/connection path
- backend connected successfully
- sample products seeded successfully

## final state

- `MongoDB connected: bibs`
- sample products inserted successfully
- database blocker removed
