# database-schema

## schema goals

- support product catalog
- support Instagram customers
- support order requests
- support conversations
- support AI-to-human handoff

## collections

- `products`
- `customers`
- `orders`
- `conversations`
- `handoffs`
- `admins`

## product keys

- `name`
- `slug`
- `description`
- `category`
- `brand`
- `tags`
- `size`
- `colors`
- `price`
- `currency`
- `stockStatus`
- `stockQuantity`
- `imageUrls`
- `coverImageUrl`
- `websiteUrl`
- `isActive`

## customer keys

- `fullName`
- `phone`
- `instagramUserId`
- `instagramUsername`
- `source`
- `defaultAddress`
- `notes`
- `lastConversationAt`

## order keys

- `customerId`
- `source`
- `items`
- `subtotal`
- `deliveryPrice`
- `currency`
- `deliveryMethod`
- `deliveryAddress`
- `customerNote`
- `adminNote`
- `status`
- `paymentStatus`
- `conversationId`

## conversation keys

- see `conversations-and-handoffs-store`

## handoff keys

- see `conversations-and-handoffs-store`

## admin keys

- `fullName`
- `email`
- `passwordHash`
- `role`
- `isActive`
- `lastLoginAt`

## relationship overview

- one customer -> many orders
- one customer -> many conversations
- one conversation -> zero or many handoffs
- one conversation -> zero or many orders
- one order -> one customer

## MVP data rules

- products must have `slug`
- products must have `websiteUrl`
- orders must store product snapshot data
- every Instagram conversation must link to a customer
- handoffs must not replace conversations

## future optional collections

- `product_embeddings`
- `notifications`
- `delivery_logs`
- `audit_logs`
- `discounts`
