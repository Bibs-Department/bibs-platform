# homepage-live-data

## page

- `store-web/pages/[locale]/index.jsx`

## data sources

- `fetchStoreApi("/api/products?limit=4")` for new arrivals
- `fetchStoreApi("/api/products?productFamily=bibs&limit=8")` for BIBS slider
- fallback to pacifier products if BIBS family data is missing

## homepage sections

- top distributor banner
- centered BIBS Azerbaijan header
- locale switcher
- navigation menu
- hero image banner
- category pills linked to filters
- live new arrivals grid
- translated story section
- BIBS collection section
- horizontal BIBS slider
- brand identity banner
- social image grid
- footer

## multilingual support

- homepage text uses `dictionary.home`
- supports `az`, `ru`, `en`

## verification

- `npm run build` passed in `store-web`
