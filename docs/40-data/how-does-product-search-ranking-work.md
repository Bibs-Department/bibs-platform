# product-search-ranking

## search behavior

- normalize incoming search text
- tokenize the query into searchable parts
- score products across multiple fields
- prefer stronger matches over basic regex filtering
- return a primary match and alternative suggestions

## ranking fields

- `name`
- `description`
- `brand`
- `category`
- `productFamily`
- `productCollection`
- `aliases`
- `keywords`
- `instagramKeywords`
- `colors`
- `visualKeywords`
- `size.value`

## output shape

- ranked `items`
- `primaryMatch`
- `alternatives`
- `queryAnalysis`
- per-product `matchScore`
- per-product `matchReason`
- per-product `matchSignals`

## alternative logic

- `similarGroup`
- `productFamily`
- `productCollection`
- `category`

## example queries

- `225 ml bottle`
- `studio red pacifier`

## why it matters

- answer text questions
- support screenshot follow-up
- detect strongest product candidate
- suggest alternatives when stock is missing
