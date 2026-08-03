# main-backend-flows

## website product listing

1. `store-web` calls `GET /api/products`
2. backend returns filtered product list
3. website renders product cards

## website product detail

1. `store-web` calls `GET /api/products/:slug`
2. backend returns product detail
3. website shows product page

## Instagram text question

example:

- `"Do you have 225 ml bottle?"`

flow:

1. Instagram sends webhook event
2. backend saves customer message
3. AI extracts product intent
4. backend calls product search logic
5. backend returns best match
6. AI writes short answer
7. response includes website product link

## Instagram screenshot question

flow:

1. customer sends image
2. webhook receives message metadata
3. backend stores image reference
4. vision model analyzes screenshot
5. backend searches best matching product
6. AI responds with product name and link

## human handoff

flow:

1. AI confidence is low
2. backend creates handoff record
3. admin view marks the case as pending
4. father or another human replies manually

## order request

flow:

1. customer confirms intent to buy
2. bot or website sends order data to `POST /api/orders`
3. backend stores order request
4. admin panel shows new order
5. delivery is handled manually
