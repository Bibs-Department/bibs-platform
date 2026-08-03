# project-master-archive-readiness

## current decision

- `project-master.md` has been moved to `project-master-source.md`
- treat `project-master-source.md` as archive source only
- do not use the archive source as the primary working doc

## archival-ready actions completed

- `docs/map.md` exists
- backend docs were split into atomic files
- buy-intent docs were split into atomic files
- request-layer docs were split into atomic files
- roadmap docs now exist
- the master source is now stored in `docs/99-archive/project-master-source.md`

## still only in `project-master-source.md`

### business and architecture

- none

### backend docs still missing as atomic files

- none

### backend implementation history

- extracted to `backend-history.md`

### data and database

- none

### admin, store, and multilingual

- none

### integrations and provider decisions

- none

### AI sales logic

- none

### documentation strategy history

- extracted to archive docs

## safe deletion conditions

- all active domains in `docs/map.md` point to real files
- no critical runtime or business section remains only in `project-master-source.md`
- roadmap, data, frontend, integrations, and ops docs are extracted
- archive audit is updated and marked clear

## current verdict

- active project work no longer depends on the root master file
- the master source has already been moved into `99-archive/`
- hard deletion is optional later, after one final comfort check
