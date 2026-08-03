# request-route-layer

## route layer

- receive request data
- read `req.params`
- read `req.query`
- read `req.body`
- call service functions
- return `res.json(...)`
- forward errors with `next(error)`

## scope

- HTTP entry only
- no business logic
- no persistence logic
