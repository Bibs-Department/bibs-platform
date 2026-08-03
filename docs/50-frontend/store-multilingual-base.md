# store-multilingual-base

## route strategy

- `/az`
- `/ru`
- `/en`
- root redirects to `/az`

## current capabilities

- locale-aware page rendering
- language dictionaries
- language switcher
- backend product fetching
- product cards from live backend data

## current design base

- branded hero section
- multilingual UI copy
- featured product grid
- support explanation section
- locale switch UI

## language support

- website supports `az`, `ru`, `en`
- Telegram alerts also support `az`, `ru`, `en`
- customer model supports `preferredLanguage`

## verification

- `/az` returned `200`
- `/ru` returned `200`
- `/en` returned `200`
