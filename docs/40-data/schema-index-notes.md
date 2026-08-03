# schema-index-notes

## products indexes

- `slug`
- `category`
- `tags`
- `name`
- `stockStatus`

## products notes

- `slug` is used for website product pages
- `tags` help search and AI matching
- `websiteUrl` helps Instagram replies
- `stockStatus` is safer than quantity alone

## customers indexes

- `instagramUserId`
- `instagramUsername`
- `phone`

## customers notes

- some customers may exist only from Instagram at first
- some may later also order on the website
- `instagramUserId` should be unique when available

## orders indexes

- `customerId`
- `status`
- `source`
- `createdAt`

## orders notes

- store product snapshot data inside `items`
- `deliveryPrice` can be null initially because Yango is manual

## conversations indexes

- `customerId`
- `instagramThreadId`
- `status`
- `needsHandoff`
- `lastMessageAt`

## conversations notes

- message embedding is acceptable for MVP
- later high-volume message history can move to separate collection

## handoffs indexes

- `conversationId`
- `customerId`
- `status`
- `priority`

## admins indexes

- `email`
- `role`

## admins notes

- do not store plain text passwords
- role-based permissions can be added later
