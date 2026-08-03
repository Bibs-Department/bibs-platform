# request-overview

## current flow

- `route -> service -> model`
- no separate controller layer in the current MVP

## current reason

- early-stage project
- solo development
- smaller backend
- less boilerplate
- faster iteration

## add controllers later if

- route files become large
- endpoint count grows a lot
- multiple developers join
- stricter separation is needed
- backend navigation becomes harder

## example

- `product.routes.js` = HTTP entry
- `product.service.js` = product logic
- `product.model.js` = schema and persistence
