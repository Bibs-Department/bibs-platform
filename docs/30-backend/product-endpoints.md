# product-endpoints

## route group

- `/api/products`

## `GET /api/products`

- website product listing
- filtered catalog browsing
- basic admin or AI catalog reads

query params:

- `q`
- `category`
- `inStock`
- `minPrice`
- `maxPrice`
- `size`
- `page`
- `limit`

## `GET /api/products/:slug`

- website product detail page
- product link resolution for AI replies
- full product lookup by public slug

## `GET /api/products/search`

- text-based Instagram product search
- direct product matching from customer questions

example inputs:

- `"225 ml bottle"`
- `"pink pacifier"`
- `"pacifier box"`

search fields:

- title
- keywords
- category
- tags
- size or ml

## `POST /api/products`

- create product from admin panel
- admin only

## `PUT /api/products/:id`

- update existing product
- admin only

## `DELETE /api/products/:id`

- archive or remove product
- admin only
- prefer soft delete
- use `isActive` instead of hard delete when possible
