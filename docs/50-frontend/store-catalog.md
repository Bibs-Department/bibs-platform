# store-catalog

## listing and detail

- localized listing pages exist
- localized detail pages exist
- product cards link to locale-aware product URLs

## listing behavior

- fetches live products from backend
- renders real catalog view
- keeps locale-aware UI

## detail behavior

- loads one real product by slug
- shows description
- shows key attributes
- shows stock state
- shows price
- shows similar products

## filter and search UI

- search field
- category filter
- family filter
- collection filter
- material filter
- color filter
- in-stock toggle
- reset action

## URL-based filters

- `q`
- `category`
- `productFamily`
- `collection`
- `material`
- `color`
- `inStock`

## backend connection

- search queries use `/api/products/search`
- non-search listing uses `/api/products`

## search intelligence

- primary match summary
- result count
- search state messaging
- alternative suggestions
