# store-routing

## root route

- `store-web/pages/index.jsx`
- URL: `/`
- role: redirect to default locale

## locale homepage

- `store-web/pages/[locale]/index.jsx`
- URLs: `/az`, `/ru`, `/en`
- role: customer-facing homepage

## catalog page

- `store-web/pages/[locale]/products/index.jsx`
- URLs: `/az/products`, `/ru/products`, `/en/products`
- role: product listing page

## product detail page

- `store-web/pages/[locale]/products/[slug].jsx`
- URLs: `/:locale/products/:slug`
- role: single product page

## app wrapper

- `store-web/pages/_app.jsx`
- not public URL
- role: global wrapper and global CSS loader

## dynamic keys

- `[locale]` = `az`, `ru`, `en`
- `[slug]` = unique product URL name

## mental model

- `/` -> redirect
- `/:locale` -> homepage
- `/:locale/products` -> catalog
- `/:locale/products/:slug` -> product detail
