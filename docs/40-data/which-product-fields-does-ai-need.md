# Which Product Fields Does AI Need?

## Purpose

This file explains which product attributes are necessary for AI-based matching, search, fallback suggestions, and screenshot-related flows.

Use this file when the question is:

- which fields should products store?
- what does the Instagram AI need to answer correctly?
- how do we support exact match and alternatives?

## Short Answer

AI should not rely only on product title.

It needs structured fields for:

- identity
- variant matching
- search support
- stock awareness
- similarity
- image matching support

## Core Principle

The AI must answer from real product data.

It must not guess:

- stock
- color
- size
- availability
- similar alternatives

So the product model must contain enough structured information to support both exact and approximate matching.

## Minimum Identity Fields

These fields identify what the product fundamentally is:

- `name`
- `slug`
- `brand`
- `category`
- `subCategory`
- `productFamily`
- `productCollection`

Why they matter:

- `name` supports customer-facing answers
- `slug` supports website links
- `brand/category/family/collection` support grouped search and logic

## Variant Fields

These fields distinguish one variation from another:

- `colors`
- `material`
- `size`
- `ageRange`
- `flowType`
- `packSize`

Why they matter:

- users often ask by color
- baby products are often age-dependent
- bottles may be searched by ml/flow/size

Without structured variant fields, the AI can only do weak text matching.

## Search Support Fields

These fields improve matching quality:

- `aliases`
- `keywords`
- `instagramKeywords`
- `tags`

Why they matter:

- customers may use informal wording
- Instagram naming may differ from website naming
- the same product may be described in multiple ways

Example:

- official name: `BIBS Glass Baby Bottle 225 ml Blush`
- user message: `225 ml bottle pink`

That should still be matchable.

## Stock And Commerce Fields

These fields are critical for correct answers:

- `stockStatus`
- `stockQuantity`
- `price`
- `currency`
- `websiteUrl`
- `isActive`

Why they matter:

- AI must know whether the item is available
- AI must know whether alternatives should be suggested
- AI must send the correct product link

## Similarity Fields

These fields support alternative suggestions:

- `similarGroup`
- `styleGroup`
- `alternativeProductIds`

Why they matter:

If the exact product is out of stock, the system should not stop at “no”.

It should offer:

- same family
- same collection
- same style group
- in-stock alternatives

## Image Matching Support Fields

These fields prepare for screenshot or image-based lookup:

- `imageUrls`
- `coverImageUrl`
- `imageLabels`
- `visualKeywords`

Why they matter:

Instagram users may send:

- post screenshots
- product photos
- cropped images

Even before a full vision model is finalized, these fields help bridge text and image context.

## Matching Priority

Recommended matching priority:

1. exact identity + variant match
2. exact family/collection match
3. best ranked in-stock match
4. closest alternatives from same similarity group

This supports the real Bibs business behavior:

- exact answer if available
- useful fallback if not available

## Example Use Case

Customer asks:

- “Do you have BIBS Studio for 4 months in red?”

The system should check:

- `productFamily = studio`
- `ageRange`
- `colors = red`
- `stockStatus`

If exact match is unavailable:

- use `similarGroup` or `productFamily`
- return in-stock alternatives

## Related Docs

- `docs/40-data/how-does-product-search-ranking-work.md`
- `buy-intent-flow`
- `docs/10-business/what-does-the-ai-bot-have-to-do.md`
