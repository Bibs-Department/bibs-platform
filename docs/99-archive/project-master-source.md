# Bibs Master Project Document

> ARCHIVED SOURCE FILE
> Status: historical reference only.
> Do not use this file as the primary working document.
> Start from `docs/map.md`.
> This file exists only as a preserved source after the modular docs split.
> Permanent deletion can be decided later after a final comfort-check audit.

## Language Rule

We continue in English unless you ask for another language.

## Project Summary

`Bibs` is an Instagram-first baby products sales system.

You currently sell products such as:

- pacifiers
- bottles
- pacifier boxes
- baby accessories

You already have around `12K` Instagram followers, so the project should be built around your real sales flow, not around a generic e-commerce idea.

The website will support the business, but Instagram DM is already the main customer entry point.

## Main Business Goal

Build a website with products coming from the backend, and connect it to an AI-supported Instagram bot that can:

- answer product questions from Instagram DM
- search real product data
- send the correct website product link
- analyze screenshots or product images
- escalate unclear cases to a human

## Core Logic

The correct MVP logic is:

1. customer writes in Instagram DM
2. webhook sends the message to the backend or AI flow
3. AI checks the real product data
4. bot replies in text
5. bot sends the matching website product link
6. if the customer sends a screenshot, the AI tries image-based product matching
7. if the bot is not confident, it forwards the case to a human
8. delivery is handled manually through Yango

## Important Business Notes

### Product Search

The bot must not guess.

It should answer only from:

- product title
- size or ml
- stock data
- price
- image
- website URL

### Screenshot Search

This is a very valuable feature because Instagram customers may send:

- product screenshots
- old post screenshots
- product photos without names

So image-based matching should be part of the design from early on.

### Human Fallback

If the bot cannot answer clearly, it should hand the case to your father or another human.

The bot should not try to fully solve:

- angry customer cases
- delivery complaints
- unusual requests
- unclear product matching
- order exceptions

### Delivery

For now, delivery should stay manual.

Reason:

- Yango price is dynamic
- a human may need to create the order
- delivery details may change in chat

So the correct MVP flow is:

1. bot collects order details
2. bot saves or summarizes the order
3. your father is notified
4. he creates the Yango delivery manually

## Final Architecture Opinion

Your latest architecture direction is correct for the MVP.

It is better than the earlier bigger architecture because:

- you are currently a solo builder
- you need speed
- the website is not live yet
- Instagram is already the real sales channel
- Meta automation and API setup already cover part of the bot side

So the project should start simple.

## Final MVP Structure

```text
Bibs/
├─ backend-api/
│  ├─ src/
│  │  ├─ routes/
│  │  ├─ models/
│  │  ├─ middleware/
│  │  ├─ services/
│  │  ├─ config/
│  │  └─ server.js
│  └─ package.json
├─ store-web/
│  ├─ pages/
│  ├─ components/
│  ├─ lib/
│  └─ package.json
├─ admin-web/
│  ├─ pages/
│  ├─ components/
│  ├─ lib/
│  └─ package.json
├─ docs/
├─ infrastructure/
│  ├─ nginx/
│  └─ docker/
├─ .env.example
└─ README.md
```

## Why This Structure Is Best Right Now

This structure is the best current choice because:

- it is simple enough for one developer
- it supports your real business flow
- it keeps backend, store, and admin separate
- it avoids heavy complexity too early
- it leaves room to grow later

## What We Intentionally Skip For Now

We should skip these in phase one:

- `worker-jobs`
- `packages/shared-*`
- separate custom `instagram-bot` service as its own codebase
- advanced queue systems
- enterprise-level monorepo setup

These can be added later if needed.

## Small Improvements To Keep

Even in the simple structure, these are worth keeping:

- `services/` inside `backend-api`
- `config/` inside `backend-api`
- `lib/` inside `store-web`
- `lib/` inside `admin-web`
- `docs/` for project memory

## Backend Role

The backend should be the single source of truth.

That means:

- backend stores product data
- website displays product data
- AI flow searches product data
- admin manages product and order data

So the website and the AI must both rely on the same backend.

## Admin Panel Role

The admin panel should be part of the MVP, even if it starts small.

It should help manage:

- products
- orders
- basic customer information
- AI handoff cases
- latest DM-based requests

This is important especially because manual intervention may still be needed often.

## Bot Logic Scenarios

### Scenario A: Text Question

Example:

- "Do you have a 225 ml bottle?"

Flow:

1. Instagram message arrives
2. AI or backend extracts product intent
3. backend searches products
4. bot replies with text
5. bot sends the website link

### Scenario B: Screenshot Or Image

Flow:

1. customer sends image
2. vision model analyzes image
3. backend finds the closest product match
4. bot replies with the closest result
5. bot sends the website link

### Scenario C: Low Confidence

Flow:

1. bot cannot identify the exact product
2. bot sends a safe fallback reply
3. human is notified
4. conversation continues manually

### Scenario D: Order Request

Flow:

1. customer wants to buy
2. bot collects name, phone, address, and product details
3. backend stores the order request
4. your father checks the request
5. Yango delivery is created manually

## Safety Rules For The AI

The bot must:

- answer from real data only
- avoid inventing stock or prices
- avoid pretending certainty when confidence is low
- escalate unclear cases
- support sales, not create confusion

## Practical Rating

### Earlier Large Architecture

Rating for your current stage: `too heavy`

It was better suited for:

- larger teams
- custom bot service from day one
- more advanced infrastructure

### Current Simplified Architecture

Rating for your current stage: `9/10`

It is strong because it is:

- realistic
- fast to build
- aligned with the business
- maintainable for one developer

## Future Upgrade Triggers

You should consider upgrading the architecture later only if:

1. the backend becomes too large
2. the Instagram automation moves fully into custom code
3. many shared types and validations are repeated
4. background jobs become necessary
5. more developers join

## Final Decision

The final recommended direction is:

Build a simple MVP with:

- `backend-api`
- `store-web`
- `admin-web`
- `infrastructure`
- `docs`

Then connect Instagram AI on top of the same backend product data, keep delivery manual, and add human fallback for unresolved cases.

## Best Next Step

The next most useful document to prepare is:

- backend API design

That should define:

- product endpoints
- order request endpoints
- Instagram message handling flow
- screenshot matching flow
- human handoff flow

## Backend API Design

## Backend Purpose

The backend is the central brain of the MVP.

It should serve three clients:

- `store-web`
- `admin-web`
- Instagram AI flow

That means the backend must store and expose the same product and order information for all parts of the system.

## Backend Responsibilities

The backend should handle:

- product management
- product search
- product detail retrieval
- order request creation
- customer data storage
- Instagram conversation storage
- AI handoff records
- admin authentication

## MVP Backend Modules

Inside `backend-api/src/`, the main modules should be:

- `routes/`
- `models/`
- `middleware/`
- `services/`
- `config/`

Recommended business modules:

- `products`
- `orders`
- `customers`
- `conversations`
- `handoffs`
- `auth`
- `uploads`

## API Route Groups

The MVP backend can start with these route groups:

- `/api/products`
- `/api/orders`
- `/api/customers`
- `/api/conversations`
- `/api/handoffs`
- `/api/auth`
- `/api/uploads`
- `/api/health`

## Product Endpoints

These endpoints support both the website and the Instagram AI.

### `GET /api/products`

Purpose:

- return product list for the website
- support filtering and search

Suggested query params:

- `q`
- `category`
- `inStock`
- `minPrice`
- `maxPrice`
- `size`
- `page`
- `limit`

### `GET /api/products/:slug`

Purpose:

- return full product detail for the website product page
- provide the AI with product page information and URL mapping

### `GET /api/products/search`

Purpose:

- search products for text-based Instagram questions

Examples:

- `"225 ml bottle"`
- `"pink pacifier"`
- `"pacifier box"`

This endpoint should search using:

- title
- keywords
- category
- tags
- size or ml

### `POST /api/products`

Purpose:

- create product from admin panel

Access:

- admin only

### `PUT /api/products/:id`

Purpose:

- update product

Access:

- admin only

### `DELETE /api/products/:id`

Purpose:

- archive or remove product

Access:

- admin only

Recommended practice:

- use soft delete or `isActive` instead of hard delete

## Order Endpoints

Since there is no Stripe yet, the first version should focus on `order request` logic, not automatic payment logic.

### `POST /api/orders`

Purpose:

- create a new order request

This may come from:

- website checkout form
- Instagram AI flow
- admin manual entry

Suggested request body:

- customer name
- phone number
- address
- notes
- selected products
- total product price
- delivery method
- source: `website` or `instagram`

### `GET /api/orders`

Purpose:

- show orders in admin panel

Suggested filters:

- `status`
- `source`
- `dateFrom`
- `dateTo`

### `GET /api/orders/:id`

Purpose:

- show full order detail

### `PATCH /api/orders/:id/status`

Purpose:

- update order state in admin panel

Suggested statuses:

- `new`
- `contacted`
- `confirmed`
- `delivery_pending`
- `delivered`
- `cancelled`

## Customer Endpoints

These endpoints help connect Instagram customers and website customers into one system.

### `GET /api/customers`

Purpose:

- list customers for admin view

### `GET /api/customers/:id`

Purpose:

- show customer profile and related orders/conversations

### `POST /api/customers`

Purpose:

- create customer record when needed

Important note:

If an Instagram user writes for the first time, the backend can create a customer profile automatically.

## Conversation Endpoints

These are important because your business is Instagram-first.

### `POST /api/conversations/instagram/webhook`

Purpose:

- receive Instagram webhook event

This route should:

1. verify webhook
2. parse the incoming message
3. identify the customer
4. save the message
5. trigger AI processing

### `GET /api/conversations`

Purpose:

- list conversations for admin panel

Suggested filters:

- `status`
- `needsHandoff`
- `customerId`

### `GET /api/conversations/:id`

Purpose:

- show conversation detail

### `POST /api/conversations/:id/reply`

Purpose:

- allow admin or human to send manual reply

## Handoff Endpoints

These endpoints support the cases where AI cannot solve the conversation safely.

### `POST /api/handoffs`

Purpose:

- create a handoff record when the bot cannot answer

Suggested triggers:

- low confidence
- customer complaint
- delivery issue
- unknown product
- repeated misunderstanding

### `GET /api/handoffs`

Purpose:

- list unresolved human-needed cases

### `PATCH /api/handoffs/:id`

Purpose:

- mark handoff as resolved or assigned

## Upload Endpoints

These support product image upload and future screenshot analysis.

### `POST /api/uploads/product-image`

Purpose:

- upload product image from admin panel

### `POST /api/uploads/customer-image`

Purpose:

- temporarily store customer screenshot or image for AI analysis

## Auth Endpoints

The MVP should keep auth simple and focused on admin access.

### `POST /api/auth/login`

Purpose:

- admin login

### `GET /api/auth/me`

Purpose:

- return current admin session/user

### `POST /api/auth/logout`

Purpose:

- end admin session

## Health Endpoint

### `GET /api/health`

Purpose:

- verify backend is alive

This is useful for deployment checks and debugging.

## Main Backend Flows

### Flow 1: Website Product Listing

1. `store-web` calls `GET /api/products`
2. backend returns filtered product list
3. website renders product cards

### Flow 2: Website Product Detail

1. `store-web` calls `GET /api/products/:slug`
2. backend returns product detail
3. website shows product page

### Flow 3: Instagram Text Question

Example:

- `"Do you have 225 ml bottle?"`

Flow:

1. Instagram sends webhook event
2. backend saves customer message
3. AI extracts product intent
4. backend calls product search logic
5. backend returns best match
6. AI writes short answer
7. response includes website product link

### Flow 4: Instagram Screenshot Question

Flow:

1. customer sends image
2. webhook receives message metadata
3. backend stores image reference
4. vision model analyzes screenshot
5. backend searches best matching product
6. AI responds with product name and link

### Flow 5: Human Handoff

Flow:

1. AI confidence is low
2. backend creates handoff record
3. admin view marks the case as pending
4. your father or another human replies manually

### Flow 6: Order Request

Flow:

1. customer confirms intent to buy
2. bot or website sends order data to `POST /api/orders`
3. backend stores order request
4. admin panel shows new order
5. delivery is handled manually

## Search Logic Requirements

The search system is one of the most important backend responsibilities.

For MVP, search should support:

- exact name search
- keyword search
- category search
- tag search
- size or ml search

Product records should therefore include fields like:

- `name`
- `slug`
- `description`
- `category`
- `tags`
- `size`
- `price`
- `stockStatus`
- `imageUrls`
- `websiteUrl`

## AI Integration Rule

The AI should not read random product information from the internet.

The backend must be the source that provides:

- product facts
- matching links
- stock status
- price data

AI should only:

- understand customer intent
- choose the best formatted response
- escalate when needed

## Logging Requirements

The backend should log:

- incoming webhook events
- search attempts
- selected product match
- order creation
- handoff creation
- admin replies
- failed requests

These logs will be very useful in Instagram operations.

## MVP Implementation Priority For Backend

The best backend build order is:

1. `products`
2. `orders`
3. `auth`
4. `customers`
5. `conversations`
6. `handoffs`
7. `uploads`

## Short Operation Gist

Backend = one central brain.

It should:

- power the website
- power the admin panel
- answer Instagram product questions
- store order requests
- support screenshot matching
- hand difficult cases to a human

## Database Recommendation

## Short Answer

For your MVP, the best primary database is:

- `MongoDB`

## Why MongoDB Fits Best Right Now

Your project has these characteristics:

- solo development
- fast MVP needs
- product catalog
- Instagram conversations
- order requests
- flexible customer data
- possible AI-related metadata

MongoDB fits this well because it is flexible and fast to build with.

## Where MongoDB Is Strong For Your Project

### 1. Flexible Product Data

Your products may have different fields such as:

- ml size
- color
- type
- brand
- image list
- tags

MongoDB handles this well without forcing rigid schema changes early.

### 2. Good For Conversation Storage

Instagram-related data can vary a lot:

- text messages
- image references
- AI match results
- handoff flags
- confidence scores

MongoDB is convenient for this kind of semi-structured data.

### 3. Faster MVP Development

For your current stage, development speed matters more than relational perfection.

MongoDB usually helps move faster for:

- products
- customers
- orders
- conversations

### 4. Works Well With Node.js

For a `Node.js + Express` backend, MongoDB is a common and practical choice.

## What About PostgreSQL

`PostgreSQL` is also a very strong database, but I would recommend it more if:

- the business already had complex reporting needs
- the order/payment logic was more advanced
- inventory relationships were very strict
- accounting-style consistency was the top concern from day one

PostgreSQL is excellent, but for your current MVP it may slow you down more than it helps.

## My Honest Recommendation

Use:

- `MongoDB` as the main database

Optionally later:

- `Redis` for cache, sessions, or temporary AI flow data

## Best Data Split For Your MVP

### Primary Database

- `MongoDB`

Use it for:

- products
- customers
- order requests
- conversations
- handoff records

### Optional Secondary Store Later

- `Redis`

Use it later for:

- webhook deduplication
- rate limiting
- temporary AI context
- caching hot product searches

## Suggested Collections

The main MongoDB collections should be:

- `products`
- `customers`
- `orders`
- `conversations`
- `handoffs`
- `admins`

## Practical Verdict

If the question is:

- "What is the best database for this project right now?"

My answer is:

- `MongoDB`

If the question is:

- "What is the most scalable and strict long-term database for a larger commerce platform?"

My answer would be:

- `PostgreSQL`

But for your current business stage, `MongoDB` is the better fit.

## Short Operation Gist

Database recommendation:

- use `MongoDB` now
- maybe add `Redis` later
- keep the system simple and fast for MVP

## Database Schema

## Schema Philosophy

The database should be simple, MVP-friendly, and built around your real operations.

That means the schema should support:

- product catalog
- Instagram customers
- order requests
- conversations
- AI-to-human handoff

The main MongoDB collections should be:

- `products`
- `customers`
- `orders`
- `conversations`
- `handoffs`
- `admins`

## `products` Collection

Purpose:

- store all website and Instagram-searchable product data

Suggested fields:

```json
{
  "_id": "ObjectId",
  "name": "Bibs 225 ml Bottle",
  "slug": "bibs-225-ml-bottle",
  "description": "Short product description",
  "category": "bottle",
  "brand": "Bibs",
  "tags": ["225 ml", "bottle", "baby", "feeding"],
  "size": {
    "value": 225,
    "unit": "ml"
  },
  "colors": ["pink", "beige"],
  "price": 22.5,
  "currency": "AZN",
  "stockStatus": "in_stock",
  "stockQuantity": 12,
  "imageUrls": [
    "https://..."
  ],
  "coverImageUrl": "https://...",
  "websiteUrl": "https://yourdomain.com/products/bibs-225-ml-bottle",
  "isActive": true,
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

Important notes:

- `slug` is used for website product pages
- `tags` help both search and AI matching
- `websiteUrl` makes Instagram replies easier
- `stockStatus` is safer than relying only on quantity

Suggested indexes:

- `slug`
- `category`
- `tags`
- `name`
- `stockStatus`

## `customers` Collection

Purpose:

- store customer identity from website or Instagram

Suggested fields:

```json
{
  "_id": "ObjectId",
  "fullName": "Customer Name",
  "phone": "+994XXXXXXXXX",
  "instagramUserId": "1784...",
  "instagramUsername": "customer_handle",
  "source": "instagram",
  "defaultAddress": {
    "city": "Baku",
    "district": "Yasamal",
    "fullText": "Full address text"
  },
  "notes": "Optional internal note",
  "lastConversationAt": "Date",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

Important notes:

- some customers may exist only from Instagram at first
- some may later also order on the website
- `instagramUserId` should be unique when available

Suggested indexes:

- `instagramUserId`
- `instagramUsername`
- `phone`

## `orders` Collection

Purpose:

- store manual or website-generated order requests

Suggested fields:

```json
{
  "_id": "ObjectId",
  "customerId": "ObjectId",
  "source": "instagram",
  "items": [
    {
      "productId": "ObjectId",
      "name": "Bibs 225 ml Bottle",
      "slug": "bibs-225-ml-bottle",
      "quantity": 1,
      "unitPrice": 22.5,
      "lineTotal": 22.5
    }
  ],
  "subtotal": 22.5,
  "deliveryPrice": null,
  "currency": "AZN",
  "deliveryMethod": "yango_manual",
  "deliveryAddress": {
    "city": "Baku",
    "district": "Narimanov",
    "fullText": "Full delivery address"
  },
  "customerNote": "Please call before delivery",
  "adminNote": "Created from Instagram DM",
  "status": "new",
  "paymentStatus": "cash_on_delivery",
  "conversationId": "ObjectId",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

Recommended status values:

- `new`
- `contacted`
- `confirmed`
- `delivery_pending`
- `delivered`
- `cancelled`

Important notes:

- store product snapshot data inside `items` so old orders stay readable even if product data changes later
- `deliveryPrice` can be null initially because Yango is handled manually

Suggested indexes:

- `customerId`
- `status`
- `source`
- `createdAt`

## `conversations` Collection

Purpose:

- store Instagram DM conversations and AI-related metadata

Suggested fields:

```json
{
  "_id": "ObjectId",
  "customerId": "ObjectId",
  "channel": "instagram",
  "instagramThreadId": "thread_123",
  "status": "open",
  "needsHandoff": false,
  "lastMessageAt": "Date",
  "messages": [
    {
      "sender": "customer",
      "type": "text",
      "text": "Do you have 225 ml bottle?",
      "imageUrl": null,
      "matchedProductIds": ["ObjectId"],
      "aiConfidence": 0.92,
      "createdAt": "Date"
    },
    {
      "sender": "bot",
      "type": "text",
      "text": "Yes, we have it. Here is the link: ...",
      "createdAt": "Date"
    }
  ],
  "lastMatchedProductIds": ["ObjectId"],
  "lastAiConfidence": 0.92,
  "lastAiIntent": "product_search",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

Important notes:

- this collection is very important for your Instagram-first workflow
- for MVP, storing `messages` as an embedded array is acceptable
- later, if message volume becomes very large, messages can move into a separate collection

Suggested indexes:

- `customerId`
- `instagramThreadId`
- `status`
- `needsHandoff`
- `lastMessageAt`

## `handoffs` Collection

Purpose:

- track cases where AI could not safely continue

Suggested fields:

```json
{
  "_id": "ObjectId",
  "customerId": "ObjectId",
  "conversationId": "ObjectId",
  "reason": "low_confidence",
  "status": "open",
  "priority": "medium",
  "summary": "Customer asked for a product from screenshot but match is unclear",
  "assignedTo": null,
  "resolvedBy": null,
  "resolvedNote": null,
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

Suggested reason values:

- `low_confidence`
- `delivery_issue`
- `customer_complaint`
- `unknown_product`
- `manual_followup`

Suggested status values:

- `open`
- `in_progress`
- `resolved`

Suggested indexes:

- `conversationId`
- `customerId`
- `status`
- `priority`

## `admins` Collection

Purpose:

- store admin login accounts for panel access

Suggested fields:

```json
{
  "_id": "ObjectId",
  "fullName": "Admin Name",
  "email": "admin@example.com",
  "passwordHash": "hashed_password",
  "role": "super_admin",
  "isActive": true,
  "lastLoginAt": "Date",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

Suggested role values:

- `super_admin`
- `operator`

Important notes:

- do not store plain text passwords
- later you can add role-based permissions if needed

Suggested indexes:

- `email`
- `role`

## Relationship Overview

Main relationships:

- one `customer` can have many `orders`
- one `customer` can have many `conversations`
- one `conversation` can create zero or many `handoffs`
- one `conversation` can be linked to zero or many `orders`
- one `order` belongs to one `customer`

## MVP Data Rules

### Rule 1

Products should always contain a valid `slug` and `websiteUrl`.

Reason:

- the Instagram AI needs to send direct product links

### Rule 2

Orders should store product snapshot information inside the order item.

Reason:

- product price or title may change later

### Rule 3

Every Instagram conversation should be linked to a `customer` record.

Reason:

- this makes admin follow-up and order history easier

### Rule 4

Handoffs should never replace conversation storage.

Reason:

- handoff is only an escalation record
- the full story must remain in `conversations`

## Future Optional Collections

These are not needed now, but may be added later:

- `product_embeddings`
- `notifications`
- `delivery_logs`
- `audit_logs`
- `discounts`

## Practical MVP Verdict

This schema is strong for your first version because it supports:

- website products
- Instagram product questions
- screenshot matching workflows
- manual Yango delivery operations
- human fallback handling

## Short Operation Gist

Schema gist:

- `products` = what you sell
- `customers` = who writes or buys
- `orders` = what they want to buy
- `conversations` = Instagram chat memory
- `handoffs` = cases AI cannot safely solve
- `admins` = who manages the system

## Backend Setup Result

The backend scaffold has now been upgraded from a single plain Node.js file into a real Express-based starter.

## Implemented Backend Structure

Current backend structure:

```text
backend-api/
├─ package.json
└─ src/
   ├─ app.js
   ├─ server.js
   ├─ config/
   │  └─ db.js
   ├─ middleware/
   │  ├─ error.middleware.js
   │  └─ not-found.middleware.js
   ├─ routes/
   │  ├─ health.routes.js
   │  ├─ product.routes.js
   │  ├─ order.routes.js
   │  ├─ customer.routes.js
   │  ├─ conversation.routes.js
   │  ├─ handoff.routes.js
   │  ├─ auth.routes.js
   │  └─ upload.routes.js
   ├─ services/
   │  └─ product.service.js
   └─ models/
```

## What Was Added

- Express app entry
- CORS support
- JSON body parsing
- MongoDB connection bootstrap
- route mounting structure
- not found middleware
- error middleware
- starter route files for all main modules
- starter service file for product search logic

## Current Route Coverage

The backend now has starter routes for:

- `/api/health`
- `/api/products`
- `/api/orders`
- `/api/customers`
- `/api/conversations`
- `/api/handoffs`
- `/api/auth`
- `/api/uploads`

## Important Note

These routes are currently scaffold routes, not final business logic yet.

That means:

- they are mounted correctly
- they return placeholder JSON responses
- the backend is now organized properly for the next implementation phase

## Dependency Direction

The backend is now prepared to use:

- `express`
- `mongoose`
- `dotenv`
- `cors`

## Why This Step Matters

This setup moves the project from planning into a real backend foundation.

Now we are ready to implement:

- real Mongoose models
- real controllers or service logic
- MongoDB queries
- admin auth flow
- Instagram webhook processing
- AI product matching logic

## Short Operation Gist

Backend setup gist:

- `app.js` = Express app and route mounting
- `server.js` = startup logic
- `db.js` = MongoDB connection
- `routes/` = API entry points
- `services/` = business logic layer
- `middleware/` = shared request handling

## Backend Dependency Installation Result

The backend dependencies have been installed successfully inside `backend-api`.

Installed packages:

- `express`
- `mongoose`
- `dotenv`
- `cors`

## Verification Result

A startup check was executed with:

- `node src/server.js`

The process stayed running until timeout, which means the server started instead of failing immediately.

At this stage, that is the expected behavior.

Important note:

- `MONGODB_URI` is still not configured yet
- the current backend startup supports running without an active database connection for early setup

## Current Backend Status

The backend is now:

- scaffolded
- dependency-ready
- startable
- ready for real model implementation

## Short Operation Gist

Install gist:

- backend packages are installed
- Express server starts
- MongoDB can be connected next
- we are ready for real data models and product logic

## Mongoose Model Design Result

The first real Mongoose models have now been created for:

- `Product`
- `Customer`
- `Order`

## Implemented Model Files

Current model files:

- `backend-api/src/models/product.model.js`
- `backend-api/src/models/customer.model.js`
- `backend-api/src/models/order.model.js`

## What Each Model Now Covers

### `Product`

The product model now supports:

- product name
- slug
- description
- category
- brand
- tags
- size
- colors
- price
- currency
- stock status
- stock quantity
- image URLs
- website URL
- active status

It also includes indexes for:

- slug
- category
- tags
- stock status
- text search on name, description, and tags

### `Customer`

The customer model now supports:

- full name
- phone
- Instagram user ID
- Instagram username
- source
- default address
- notes
- last conversation date

It also includes indexes for:

- Instagram user ID
- Instagram username
- phone

### `Order`

The order model now supports:

- linked customer
- source
- order items
- subtotal
- delivery price
- currency
- delivery method
- delivery address
- customer note
- admin note
- order status
- payment status
- optional linked conversation

It also includes indexes for:

- customer ID
- status
- source
- created date

## Why This Step Matters

This is the point where the backend stops being only route structure and starts gaining real business data shape.

Now we have actual model definitions for:

- what you sell
- who the customer is
- what they want to buy

That is the base needed before implementing real product search and real order creation.

## Important Note

The models have been created, but they are not fully connected to route logic yet.

That means:

- the schema layer is ready
- the API still needs real CRUD and query logic next

## Short Operation Gist

Model gist:

- `Product` = catalog data + website links
- `Customer` = Instagram or website buyer identity
- `Order` = manual or website order request

This is the first real data backbone of the project.

## Product API Implementation Result

The product API is now connected to real Mongoose-based logic instead of placeholder responses.

## Implemented Files

Updated product backend files:

- `backend-api/src/routes/product.routes.js`
- `backend-api/src/services/product.service.js`
- `backend-api/src/models/product.model.js`

## What The Product API Can Now Do

### List Products

`GET /api/products`

Now supports:

- pagination
- active product filtering
- category filtering
- brand filtering
- stock filtering
- price filtering
- size filtering
- tag filtering
- text search with `q`

### Search Products

`GET /api/products/search`

Now uses the same real MongoDB-backed search logic as the product list endpoint.

This is useful for:

- website filtering
- Instagram text product matching
- future AI product lookup

### Get Product Detail

`GET /api/products/:slug`

Now returns the real product document by `slug`.

### Create Product

`POST /api/products`

Now creates a real product in MongoDB.

It also normalizes:

- tags
- colors
- image URLs
- size values
- price
- stock quantity

### Update Product

`PUT /api/products/:id`

Now updates a real product in MongoDB.

### Archive Product

`DELETE /api/products/:id`

This now performs soft archive behavior by setting:

- `isActive = false`

That is safer than hard deletion for business data.

## Search Logic Notes

The product search logic now supports matching on:

- name
- description
- brand
- category
- tags

This is a good MVP base for the later Instagram AI flow.

## Important Cleanup Done

During verification, a duplicate Mongoose index warning was found on the product `slug`.

That duplication has been removed so the product model is cleaner now.

## Why This Step Matters

This is the first backend module that now behaves like a real business API.

That means the project can now move toward:

- product CRUD from admin
- product listing on website
- product link sending for Instagram AI

## Short Operation Gist

Product API gist:

- backend can now store products
- backend can now search products
- backend can now return product detail by slug
- backend can now soft-archive products

This is the first real working business module in the backend.

## Customer And Order API Implementation Result

The customer and order APIs are now connected to real Mongoose-based logic.

Important scope note:

- this implementation is intentionally built **without automated payment system logic**
- orders are treated as `order requests` for your current manual business flow

## Implemented Files

Updated backend files:

- `backend-api/src/routes/customer.routes.js`
- `backend-api/src/routes/order.routes.js`
- `backend-api/src/services/customer.service.js`
- `backend-api/src/services/order.service.js`
- `backend-api/src/models/customer.model.js`

## What The Customer API Can Now Do

### List Customers

`GET /api/customers`

Now supports:

- pagination
- source filtering
- simple text search by name, phone, or Instagram username

### Get Customer Detail

`GET /api/customers/:id`

Now returns:

- the real customer document
- recent orders related to that customer

### Create Customer

`POST /api/customers`

Now creates a real customer in MongoDB.

## What The Order API Can Now Do

### List Orders

`GET /api/orders`

Now supports:

- pagination
- status filtering
- source filtering
- customer filtering
- date filtering

### Get Order Detail

`GET /api/orders/:id`

Now returns a real order with linked customer information.

### Create Order Request

`POST /api/orders`

Now creates a real order request in MongoDB.

This flow supports:

- website order request
- Instagram order request
- admin-created order request

The create logic now:

- resolves or creates the customer
- builds order items
- pulls product info when possible
- calculates item line totals
- calculates subtotal
- stores delivery information

### Update Order Status

`PATCH /api/orders/:id/status`

Now updates the order request status in MongoDB.

## Important Business Behavior

This order logic is designed for your current flow:

- no Stripe
- no online payment capture
- manual delivery process
- Yango handled by human action

So the backend currently treats orders as:

- customer intent to buy
- saved order details
- status-managed manual operations

## Customer Resolution Logic

When a new order is created, the backend can:

- use an existing `customerId`
- find a customer by Instagram user ID
- find a customer by phone
- create a new customer automatically if needed

This is especially useful for Instagram-driven sales.

## Why This Step Matters

This is the second real business module after products.

Now the backend can handle:

- who the customer is
- what they want to buy
- where it should be delivered
- what status the order is in

That is the operational core of your manual MVP.

## Cleanup Done

During verification, a duplicate Mongoose index warning was found on `instagramUserId` in the customer model.

That duplicate index definition has been cleaned up.

## Short Operation Gist

Customer and order gist:

- `Customer API` now stores and finds buyers
- `Order API` now stores real order requests
- orders work without payment integration
- the backend now matches your Instagram-to-manual-delivery workflow

## Controller Layer Decision

## Current Decision

For the current MVP, the backend works **without a separate controller layer**.

## Why We Chose This

This is the right choice right now because:

- the project is still early-stage
- you are building solo
- the backend is still small enough to stay understandable
- adding controllers now would create more files and more structure without enough real benefit

## What Replaces Controllers In Our Current Structure

Instead of:

- `route -> controller -> service -> model`

we are using:

- `route -> service -> model`

## How This Works In Practice

### `routes`

Route files currently do the thin HTTP work:

- receive request data
- read `req.params`, `req.query`, `req.body`
- call the correct service function
- return `res.json(...)`
- forward errors with `next(error)`

### `services`

Service files do the main business work:

- validation of business conditions
- database queries
- create/update/search logic
- business error generation
- response-ready result building

### `models`

Model files define MongoDB data shape and interact with the database through Mongoose.

## Why This Is Good For The MVP

This structure is good for now because:

- route files stay thin
- service files hold the important logic
- there is less boilerplate
- development is faster
- maintenance is easier for one developer

## Simple Example

In the current backend:

- `product.routes.js` handles HTTP entry
- `product.service.js` handles product logic
- `product.model.js` handles product schema

So the small request/response part that a controller would normally do is currently handled directly inside the route file.

## When Controllers Would Become Useful

We should consider adding controllers later if:

1. route files become too large
2. the number of endpoints grows a lot
3. multiple developers join the project
4. we want stricter architectural separation
5. the backend starts becoming harder to navigate

## Final Recommendation

For now, we should keep:

- `routes + services + models + middleware`

and skip:

- separate `controllers`

That is the best balance for MVP speed and clarity.

## Short Operation Gist

Controller decision gist:

- no separate controllers for now
- thin routes replace the HTTP part of controllers
- services replace the business part of controllers
- this keeps the backend simpler during MVP

## Conversation And Handoff Models Result

The remaining core MongoDB models have now been created for:

- `Conversation`
- `Handoff`

This completes the first full MVP data backbone of the backend.

## Implemented Model Files

New model files:

- `backend-api/src/models/conversation.model.js`
- `backend-api/src/models/handoff.model.js`

## What The `Conversation` Model Covers

The conversation model now supports:

- linked customer
- channel type
- Instagram thread ID
- conversation status
- handoff flag
- last message date
- embedded message history
- matched product references
- AI confidence
- AI intent

### Embedded Message Structure

Each conversation message can now store:

- sender
- type
- text
- image URL
- matched product IDs
- AI confidence
- created date

This is important for your Instagram-first workflow because the backend now has a clear place to store:

- customer DM text
- screenshot-related messages
- bot replies
- admin replies later
- AI match confidence

## What The `Handoff` Model Covers

The handoff model now supports:

- linked customer
- linked conversation
- reason for escalation
- status
- priority
- summary
- assigned admin
- resolved admin
- resolved note

This gives the backend a dedicated place to store cases such as:

- low confidence product match
- delivery issue
- customer complaint
- unknown product
- manual follow-up need

## Why This Step Matters

Now the backend can model the full business loop:

- product exists
- customer writes
- conversation is stored
- order request may be created
- unresolved case may be handed to a human

That is very close to your actual business workflow.

## Verification Result

The new model files were loaded successfully in a Node check.

So at this stage:

- the schemas are valid
- the model layer is consistent
- the conversation and handoff data structure is ready for API implementation

## Short Operation Gist

Conversation and handoff gist:

- `Conversation` = Instagram chat memory
- `Handoff` = AI cannot solve, human must continue
- backend can now remember messages and track unresolved cases

## Conversation And Handoff API Implementation Result

The conversation and handoff APIs are now connected to real Mongoose-based logic.

## Implemented Files

Updated backend files:

- `backend-api/src/routes/conversation.routes.js`
- `backend-api/src/routes/handoff.routes.js`
- `backend-api/src/services/conversation.service.js`
- `backend-api/src/services/handoff.service.js`

## What The Conversation API Can Now Do

### Receive Instagram Webhook Payload

`POST /api/conversations/instagram/webhook`

Now supports:

- finding or creating the Instagram customer
- finding or creating the conversation thread
- storing the incoming customer message
- updating last message time

This gives the backend a real place to capture Instagram DM events.

### List Conversations

`GET /api/conversations`

Now supports:

- pagination
- status filtering
- handoff filtering
- customer filtering

### Get Conversation Detail

`GET /api/conversations/:id`

Now returns:

- the real conversation document
- linked customer info
- last matched product references

### Save Manual Reply

`POST /api/conversations/:id/reply`

Now supports:

- saving a manual reply to the conversation
- marking the conversation resolved if needed

This is important for your father or admin flow.

## What The Handoff API Can Now Do

### List Handoffs

`GET /api/handoffs`

Now supports:

- pagination
- status filtering
- priority filtering
- customer filtering

### Create Handoff

`POST /api/handoffs`

Now supports:

- creating a real escalation record
- linking the handoff to customer and conversation
- automatically marking the conversation as `waiting_human`
- setting `needsHandoff = true`

### Update Handoff

`PATCH /api/handoffs/:id`

Now supports:

- updating status
- updating priority
- updating summary
- assigning a human
- resolving the handoff

When a handoff is marked `resolved`, the related conversation is also updated.

## Why This Step Matters

Now the backend can support the real Instagram support loop:

1. customer writes
2. conversation is stored
3. AI can respond or process later
4. if the case is unclear, a handoff record is created
5. human follow-up can continue from stored conversation history

This is very important for your business because it reduces the chance that customer messages are forgotten or lost.

## Verification Result

The updated conversation and handoff route modules were loaded successfully in Node checks.

So at this stage:

- route wiring is valid
- service imports are valid
- the conversation and handoff API layer is ready for real business usage

## Short Operation Gist

Conversation and handoff API gist:

- Instagram messages can now be stored
- conversation history can now be listed
- human escalation can now be tracked
- unresolved cases can now move from AI to human properly

## Seed Sample Products Result

A sample product seed script has now been added so the backend can be tested with realistic catalog data.

## Implemented Files

Updated backend files:

- `backend-api/scripts/seed-products.js`
- `backend-api/package.json`

## What The Seed Script Does

The script inserts or updates sample baby product records in MongoDB using `slug` as the unique identity.

It currently seeds example products such as:

- bottle
- pacifier
- pacifier box
- feeding accessory
- baby accessory

Each sample product includes:

- name
- slug
- description
- category
- brand
- tags
- price
- stock status
- image URLs
- website URL

## Run Command

From `backend-api`, the seed script can be run with:

```bash
npm run seed:products
```

## Important Notes

- the script requires `MONGODB_URI`
- it uses `STORE_WEB_URL` when available
- it performs upsert behavior, so running it again updates existing sample products instead of creating duplicates

## Why This Step Matters

This makes development easier because the backend no longer needs to stay empty during testing.

Now we can test:

- product list API
- product search API
- order creation with real product references
- future website product pages
- future Instagram product matching

## Short Operation Gist

Seed gist:

- sample products can now be inserted into MongoDB
- the backend can now be tested with real catalog data
- repeated runs stay safe because products are upserted by `slug`

## MongoDB Connection Setup Result

The MongoDB connection flow has now been prepared more clearly for local development.

## Updated Files

Updated project files:

- `.env.example`
- `backend-api/src/config/db.js`
- `backend-api/scripts/seed-products.js`

## Environment Setup Direction

The root `.env.example` now includes practical local defaults for:

- `NODE_ENV`
- `PORT`
- `MONGODB_URI`
- `STORE_WEB_URL`
- `ADMIN_WEB_URL`

Example local MongoDB value:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/bibs
```

## How The Backend Connection Works

The backend database bootstrap now:

- reads `MONGODB_URI` from environment
- skips connection safely if the variable is missing
- avoids reconnecting if Mongoose is already connected
- uses a short server selection timeout
- logs the connected database name

## How The Seed Script Works Now

The sample product seed script now uses the shared backend DB connection helper instead of opening a separate custom connection flow.

That keeps the project more consistent.

## Practical Setup Steps

To use MongoDB locally, the practical flow is:

1. copy `.env.example` to `.env`
2. keep or update `MONGODB_URI`
3. start MongoDB locally or use MongoDB Atlas
4. run the backend
5. run the product seed script

## Local Development Example

If MongoDB is installed locally, the expected value can be:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/bibs
```

Then:

```bash
cd backend-api
npm run seed:products
npm run dev
```

## Atlas Direction

If you use MongoDB Atlas later, `MONGODB_URI` should be replaced with your Atlas connection string.

The app code does not need major changes for that.

## Why This Step Matters

This setup makes the backend easier to run consistently because:

- env expectations are clearer
- DB startup behavior is cleaner
- seed and app use the same connection direction

## Short Operation Gist

MongoDB setup gist:

- `.env.example` now shows a real local MongoDB pattern
- backend DB connection is cleaner
- seed script and backend now follow the same connection flow

## MongoDB Connection Test Result

The local `.env` structure was corrected to include:

- database name in `MONGODB_URI`
- `STORE_WEB_URL`
- proper Atlas URI query parameters

After that, the product seed script was executed.

## Test Result

The Atlas connection reached the cluster, but authentication failed.

Observed result:

- MongoDB server was reachable
- Atlas returned `Authentication failed`

This means the remaining blocker is:

- incorrect database username
- incorrect database password
- or a password that needs URL encoding

## Current Status

So the project is now at this point:

- Atlas project exists
- cluster exists
- backend connection format is correct
- real credentials still need to be inserted into `.env`

## Short Operation Gist

Connection test gist:

- URI format is now fixed
- Atlas is reachable
- login credentials are still wrong or placeholder-based

## Atlas Credential Retry Result

The real Atlas username and password were inserted into the local `.env`, and the seed script was run again.

## Result

Authentication still failed.

That means:

- the connection string format is acceptable
- the cluster is reachable
- the current Atlas database user credentials are still not being accepted by Atlas

## Most Likely Cause Now

At this stage, the most likely issue is on the Atlas side:

- the database user password is different from the one copied
- the database user was not fully created or saved
- the user needs a password reset

## Best Next Action

The fastest recovery path is:

1. open Atlas
2. go to `Database & Network Access`
3. open `Database Access`
4. find the current database user
5. edit or reset the password
6. save the new password
7. update `.env`
8. rerun the seed

## Short Operation Gist

Atlas retry gist:

- code side looks fine
- cluster is reachable
- current Atlas credentials are still invalid
- Atlas user should be reset next

## Atlas User Update And Seed Retry Result

The Atlas user was updated to use:

- `bibs_admin`

and the local `.env` was updated accordingly.

## Seed Retry Result

The next seed retry no longer returned an authentication error.

That means the previous username/password problem appears resolved.

The new error is:

- TLS / SSL internal alert during MongoDB connection

## Likely Cause

Atlas was still showing deployment/configuration changes in progress at the same time.

So the most likely explanation is:

- Atlas is still applying user/security changes
- the cluster is temporarily not ready for stable client connections yet

## Current Status

So the state has improved to:

- credentials are likely correct now
- Atlas connection reaches a later stage
- the remaining blocker looks temporary and cluster-side

## Short Operation Gist

Atlas latest gist:

- auth problem looks fixed
- new user is being used
- current blocker is temporary TLS/cluster readiness issue

## Seed Retry After Cluster Ready

The seed script was retried again after Atlas showed the cluster as active.

## Result

The backend now successfully reaches MongoDB and reports:

- `MongoDB connected: bibs`

So:

- database name is correct
- username/password are accepted
- initial Atlas connection works

But the write operation still fails with a TLS network error during the seed process.

## Meaning

This means the main remaining issue is no longer:

- auth
- basic connection string format

It is now more likely related to:

- TLS/network stability
- Node/driver environment on the current machine
- Atlas connection behavior during actual operations

## Helpful Note

MongoDB Compass can now help isolate the problem.

If Compass can connect and browse the cluster normally, then:

- Atlas is okay
- credentials are okay
- the remaining issue is more likely in the Node/runtime path

## Short Operation Gist

Latest seed gist:

- Atlas auth now works
- MongoDB connection is established
- current blocker is a TLS error during DB write
- Compass is useful now to isolate the issue

## Compass TLS Diagnostic Result

MongoDB Compass was tested with the same Atlas connection string.

## Result

Compass also failed with a TLS error:

- `TLSV1_ALERT_INTERNAL_ERROR`

## Meaning

This is a very important diagnostic result because it shows:

- the issue is not only in the backend code
- the issue is not only in Mongoose
- the issue is affecting multiple MongoDB clients on the same machine

So the most likely problem area is now:

- local network or ISP behavior
- antivirus or firewall HTTPS/TLS inspection
- VPN or proxy interference
- local TLS/runtime environment
- temporary Atlas connection path issue

## Practical Conclusion

At this stage, the project code should not be treated as the main blocker.

The blocker is most likely:

- machine/network/TLS side

## Short Operation Gist

Compass gist:

- Compass fails with the same TLS error
- this strongly suggests the issue is outside the app code

## Mongosh Connection Test Result

`mongosh` is installed on the machine and was used to test the same Atlas connection.

Test command result:

- `db.runCommand({ ping: 1 })` returned `{ ok: 1 }`

## Meaning

This is a very important diagnostic result.

It proves that:

- Atlas credentials are valid
- the Atlas cluster is reachable
- the connection string works
- the database itself is available

## Updated Diagnosis

Because:

- `mongosh` works
- backend seed fails with TLS during write
- Compass fails with TLS

the most likely issue is now:

- Node/driver runtime compatibility
- Compass client/runtime compatibility

and **not**:

- wrong username/password
- wrong cluster
- wrong database name
- general Atlas outage

## Practical Conclusion

The project is now unblocked at the Atlas credential level.

The next best technical direction is:

1. update backend Mongo-related packages
2. retry the seed
3. if needed, test on a Node LTS version later

## Short Operation Gist

Mongosh gist:

- Atlas connection is valid
- auth is valid
- cluster is reachable
- remaining problem is client/runtime-specific

## Mongo Package Upgrade Result

The backend Mongo-related packages were upgraded to newer versions.

Updated package versions:

- `mongoose` -> `9.4.1`
- `dotenv` -> `17.4.0`

## Seed Retry Result After Upgrade

The seed script was retried again after the package update.

Result:

- the TLS write-path error still remains in the Node runtime path

## Meaning

This tells us:

- Atlas is still valid and reachable
- package freshness alone did not solve the issue
- the current blocker is still specific to the local Node/driver runtime path on this machine

## Practical Conclusion

The project should not stay blocked on this one environment issue.

A practical fallback is now justified:

- use `mongosh` for immediate seeding
- continue backend and frontend development
- revisit the Node runtime TLS issue separately later if needed

## Short Operation Gist

Mongo upgrade gist:

- packages are updated
- TLS issue still exists in Node path
- fastest path forward is temporary seeding through `mongosh`

## Working MongoDB Cluster Result

The local `.env` was updated to use a new working Atlas cluster/connection path.

After switching to that new MongoDB server:

- the seed script connected successfully
- the `bibs` database was reached
- sample products were inserted successfully

## Successful Seed Result

Observed successful output:

- `MongoDB connected: bibs`
- `Seeded 5 sample products`

## Meaning

This confirms:

- the current MongoDB server in `.env` is valid
- the backend can now use the database successfully
- sample catalog data now exists inside the project database

## Cleanup Done

The product seed script was also updated to remove the deprecated Mongoose `new` option in favor of:

- `returnDocument: "after"`

## Practical Conclusion

The database setup is now effectively working for the project.

This removes the MongoDB setup blocker and allows the project to continue normally.

## Short Operation Gist

Working DB gist:

- new Atlas cluster works
- products are seeded successfully
- MongoDB is now ready for Bibs development

## Local Backend Run Result

The local backend server was started successfully against the current project setup.

## Verification Result

The health endpoint responded successfully:

```json
{"ok":true,"service":"backend-api"}
```

This confirms:

- the backend runs locally
- Express route mounting is working
- the local API is reachable on port `5000`

## Local Development URL

Current local backend base URL:

```text
http://localhost:5000
```

Health check URL:

```text
http://localhost:5000/api/health
```

## Practical Meaning

At this stage, the project now has:

- working MongoDB connection
- seeded sample products
- running local backend API

That means the backend is ready for frontend integration and endpoint testing.

## Short Operation Gist

Local backend gist:

- backend is running locally
- `/api/health` works
- port `5000` is active
- project is ready for API testing or frontend connection

## Product API Test Result

The live product API was tested against the running local backend.

## Initial Problem Found

At first, the product routes were timing out with Mongoose buffering errors.

Root cause:

- the backend server was loading environment variables only from the local `backend-api` folder
- the real `.env` file is located at the project root
- because of that, the backend started without the active MongoDB connection URI

## Fix Applied

`backend-api/src/server.js` was updated so the backend loads the root project `.env` correctly.

After that:

- the backend was restarted
- product routes were tested again

## Successful Endpoint Tests

### `GET /api/health`

Returned:

- backend is alive

### `GET /api/products`

Returned:

- seeded sample products successfully
- pagination info

### `GET /api/products/search?q=bottle`

Returned:

- matching bottle-related products successfully

### `GET /api/products/:slug`

Returned:

- the single product detail successfully

## Practical Meaning

This confirms that:

- backend runtime env loading is now correct
- MongoDB reads are working inside the real API
- the seeded products are available through backend endpoints

## Short Operation Gist

Product API test gist:

- root `.env` loading bug was fixed
- product routes now work
- seeded products are reachable through the API

## Customer And Order API Test Result

The live customer and order APIs were tested against the running backend.

## Initial List Checks

Before creation, both endpoints responded successfully and returned empty results:

- `GET /api/customers`
- `GET /api/orders`

That confirmed the routes were alive and the collections were readable.

## Sample Order Request Test

A real sample order request was created through:

- `POST /api/orders`

The sample payload simulated the current business flow:

- source: `instagram`
- customer info included
- order items referenced seeded products by `slug`
- delivery method: `yango_manual`
- delivery address included
- customer note included

## Successful Result

The order creation worked successfully and the backend:

- auto-created the customer
- resolved products from existing catalog data
- calculated item totals
- calculated subtotal
- stored delivery information
- saved the order request with status `new`

## Verified Follow-Up Reads

The following endpoint checks were also successful:

- `GET /api/customers`
- `GET /api/orders`
- `GET /api/customers/:id`
- `GET /api/orders/:id`

These confirmed that:

- the created customer is stored
- the created order is stored
- customer detail returns related recent orders
- order detail returns linked customer information

## Practical Meaning

This proves that the manual order-request workflow is operational in the backend.

So the project can already support this kind of real flow:

1. customer wants to buy
2. backend creates or finds the customer
3. backend saves the order request
4. admin side can later review the order
5. delivery can continue manually through Yango

## Short Operation Gist

Customer and order API test gist:

- customer creation works through order flow
- order request creation works
- product lookup by slug works inside orders
- the manual commerce flow is now functional in the backend

## Conversation And Handoff API Test Result

The live conversation and handoff APIs were tested successfully against the running backend.

## Initial List Checks

Before creation, both endpoints responded successfully and returned empty results:

- `GET /api/conversations`
- `GET /api/handoffs`

## Sample Instagram Webhook Test

A sample Instagram-style webhook payload was sent through:

- `POST /api/conversations/instagram/webhook`

The sample payload included:

- Instagram user ID
- Instagram username
- customer name
- Instagram thread ID
- customer message text
- simple AI intent value

## Successful Conversation Result

The webhook processing worked successfully and the backend:

- created or found the customer
- created the conversation thread
- stored the incoming customer message
- saved the Instagram thread ID
- saved the AI intent marker

## Manual Reply Test

A manual reply was then added through:

- `POST /api/conversations/:id/reply`

This successfully stored an admin reply inside the same conversation history.

## Handoff Creation Test

A handoff record was then created through:

- `POST /api/handoffs`

This worked successfully and the backend:

- created the escalation record
- linked it to customer and conversation
- marked the conversation as `waiting_human`
- set `needsHandoff = true`

## Verified Follow-Up Reads

The following endpoint checks were also successful:

- `GET /api/conversations`
- `GET /api/handoffs`
- `GET /api/conversations/:id`

These confirmed that:

- the conversation is stored
- the message history is stored
- the handoff is stored
- the conversation status changes correctly after escalation

## Practical Meaning

This proves that the backend now supports the core Instagram support loop:

1. customer writes
2. conversation is saved
3. admin or bot reply can be stored
4. unresolved case can be escalated
5. human follow-up state is visible in the backend

This matches your real business need very well.

## Short Operation Gist

Conversation and handoff API test gist:

- Instagram webhook intake works
- DM history storage works
- manual reply storage works
- handoff creation works
- conversation state updates correctly for human follow-up

## Handoff Notification Decision

## Chosen Notification Channel

For the MVP, the chosen internal notification channel for handoff cases is:

- `Telegram`

## What This Means

When the backend detects that AI or automation cannot safely continue, the system should eventually:

1. create a `handoff` record
2. mark the conversation as `waiting_human`
3. send a Telegram alert to your father

## Why Telegram Was Chosen

Telegram is the best first option for this project because:

- it is simpler for internal alerts
- it is generally lower-cost or free for this use case
- it is easier to integrate than WhatsApp Business for MVP
- it fits your current need for fast human follow-up

## What We Are Not Choosing Right Now

For the MVP, we are **not** choosing:

- `WhatsApp API`

Reason:

- higher cost
- more complexity
- unnecessary for first internal handoff alerts

## Intended Future Flow

The intended alert flow is:

1. customer asks something unclear
2. backend creates `handoff`
3. Telegram message is sent to your father
4. father opens admin panel or Instagram-related tools
5. father continues the case manually

## Short Operation Gist

Telegram handoff gist:

- Telegram is now the chosen alert channel for your father
- handoff records stay in database
- Telegram will be the first real notification path for unresolved cases

## Admin Web Setup Result

The admin web app has been upgraded from a single placeholder page into a real starter structure.

## Implemented Admin App Structure

Current admin app structure now includes:

- shared layout
- dashboard card components
- section intro component
- global styling
- API base helper
- dedicated pages for:
  - dashboard
  - orders
  - conversations
  - handoffs
  - products

## Implemented Files

Updated admin files:

- `admin-web/package.json`
- `admin-web/pages/_app.js`
- `admin-web/pages/index.js`
- `admin-web/pages/orders.js`
- `admin-web/pages/conversations.js`
- `admin-web/pages/handoffs.js`
- `admin-web/pages/products.js`
- `admin-web/components/admin-layout.js`
- `admin-web/components/dashboard-card.js`
- `admin-web/components/section-intro.js`
- `admin-web/lib/api.js`
- `admin-web/styles/globals.css`

## What This Setup Gives Us

The admin app is now shaped around the real backend modules already built:

- products
- orders
- conversations
- handoffs

So the UI direction now matches the backend direction.

## Current State

This is still a frontend foundation, not yet a fully connected admin dashboard.

That means:

- page structure exists
- visual direction exists
- navigation exists
- backend data fetching is not fully connected yet

## Practical Meaning

This step is important because the admin panel is the human operations side of Bibs.

It will later help your father or admin:

- review order requests
- inspect conversations
- handle handoffs
- manage products

## Short Operation Gist

Admin web gist:

- admin app now has real structure
- pages match backend business modules
- ready for API connection in the next steps

## Frontend File Convention Decision

## Current Decision

For the frontend side of the project, the chosen file convention is:

- `Next.js + .jsx`

For the backend side, the chosen file convention remains:

- `Node.js/Express + .js`

## What Was Updated

The React page/component files were renamed to `.jsx` in:

- `admin-web`
- `store-web`

## Why

This matches the desired project direction:

- frontend uses React JSX files
- backend uses plain JavaScript files

## Practical Meaning

From this point forward:

- frontend React pages/components should be written as `.jsx`
- backend server/routes/services/models stay `.js`

## Short Operation Gist

Frontend convention gist:

- `admin-web` now uses `.jsx`
- `store-web` now uses `.jsx`
- backend remains `.js`

## Admin Web Install And Run Result

The admin web dependencies were installed successfully and the local Next.js dev server was started.

## Verification Result

The admin app responded successfully on:

```text
http://localhost:3001
```

HTTP result:

- `200`

## Practical Meaning

This confirms that:

- the admin app dependencies are installed
- the Next.js dev server starts correctly
- the local admin dashboard is reachable in the browser

## Local Admin URL

Current local admin web URL:

```text
http://localhost:3001
```

## Short Operation Gist

Admin runtime gist:

- admin dependencies are installed
- admin dev server is running
- admin web is reachable on port `3001`

## Admin Dashboard Live API Connection Result

The admin dashboard has now been connected to the live backend API.

## Updated Files

Updated admin files:

- `admin-web/lib/api.js`
- `admin-web/pages/index.jsx`
- `admin-web/pages/orders.jsx`
- `admin-web/pages/conversations.jsx`
- `admin-web/pages/handoffs.jsx`
- `admin-web/pages/products.jsx`
- `admin-web/styles/globals.css`

## What Was Added

The admin app now fetches real backend data using server-side page loading.

This includes:

- dashboard summary counts
- real order list
- real conversation list
- real handoff list
- real product list

## Dashboard Behavior

The dashboard home page now shows live summary numbers for:

- products
- orders
- conversations
- handoffs

It also shows quick operational mini-stats such as:

- open handoffs
- waiting human conversations
- new orders

## Section Page Behavior

The main admin pages now load live data:

- `orders`
- `conversations`
- `handoffs`
- `products`

Instead of placeholder-only text, they now render backend records when available.

## Verification Result

The following pages responded successfully with HTTP `200`:

- `/`
- `/orders`
- `/conversations`
- `/handoffs`
- `/products`

This confirms that the admin frontend is now connected to the live backend path successfully.

## Practical Meaning

This is a major step because the admin app is no longer only a visual shell.

It is now starting to behave like a real operations panel for:

- order review
- conversation monitoring
- handoff tracking
- product oversight

## Short Operation Gist

Admin API gist:

- admin pages now load real backend data
- dashboard has live summary counts
- operations pages are now connected to the API

## Backend Architecture Reassessment

## Current Concern

There is a valid concern that the current backend structure may become too weak if the project grows into a larger real system with:

- Instagram integration
- AI product matching
- Telegram notifications
- multilingual website behavior
- human handoff workflows
- larger catalog and richer product logic

## Honest Assessment

This concern is correct.

The current backend was designed to move fast and get the operational flow working, but it is not necessarily the final ideal structure for a larger long-term system.

## What Was Good About The Current Structure

The current structure was useful because it helped us quickly build:

- product APIs
- customer and order APIs
- conversation and handoff APIs
- working MongoDB setup
- working admin dashboard connection

So it was good for momentum.

## What Can Become Weak Later

As the project grows, these parts may become limiting:

- no dedicated controller layer
- growing service files
- limited request validation structure
- notification logic not yet separated deeply
- AI logic not yet isolated as its own strong application layer

## Recommended Upgrade Direction

If we are now treating Bibs as a bigger long-term project, the backend should move toward:

- `routes`
- `controllers`
- `services`
- `models`
- `validators`
- `integrations`

## Suggested Future Responsibility Split

### `routes`

Only map HTTP endpoints to controller functions.

### `controllers`

Handle:

- request input extraction
- response formatting
- calling service layer
- error forwarding

### `services`

Handle:

- business logic
- workflow orchestration
- cross-entity logic

### `models`

Handle:

- MongoDB schemas
- indexes
- persistence structure

### `validators`

Handle:

- body validation
- query validation
- request contract enforcement

### `integrations`

Handle external systems like:

- Instagram / Meta
- Telegram
- AI provider
- Cloudinary

## Important Conclusion

So the right conclusion is:

- the current backend is not "wrong"
- but it may not be the final best architecture for the full system

## Recommended Next Architectural Step

If we decide to strengthen the backend now, the most logical next refactor is:

1. add `controllers`
2. add `validators`
3. separate `integrations`
4. prepare dedicated AI and Telegram service boundaries

## Short Operation Gist

Architecture reassessment gist:

- your concern is valid
- current backend is good for momentum but may be too light for long-term scale
- the next strong upgrade is `controllers + validators + integrations`

## Final Backend Folder Structure

## Goal

This is the recommended long-term backend structure for Bibs as a larger real project.

It is designed to support:

- Instagram integration
- AI product matching
- Telegram notifications
- multilingual website support
- order management
- conversation memory
- human handoff workflows

## Recommended Backend Structure

```text
backend-api/
├─ package.json
├─ scripts/
│  ├─ seed-products.js
│  └─ ...
├─ seeders/
│  ├─ product.seeder.js
│  └─ ...
└─ src/
   ├─ server.js
   ├─ app.js
   ├─ config/
   │  ├─ db.js
   │  ├─ env.js
   │  └─ ...
   ├─ routes/
   │  ├─ product.routes.js
   │  ├─ order.routes.js
   │  ├─ customer.routes.js
   │  ├─ conversation.routes.js
   │  ├─ handoff.routes.js
   │  ├─ auth.routes.js
   │  └─ upload.routes.js
   ├─ controllers/
   │  ├─ product.controller.js
   │  ├─ order.controller.js
   │  ├─ customer.controller.js
   │  ├─ conversation.controller.js
   │  ├─ handoff.controller.js
   │  ├─ auth.controller.js
   │  └─ upload.controller.js
   ├─ services/
   │  ├─ product.service.js
   │  ├─ order.service.js
   │  ├─ customer.service.js
   │  ├─ conversation.service.js
   │  ├─ handoff.service.js
   │  ├─ ai/
   │  │  ├─ ai-matching.service.js
   │  │  ├─ ai-reply.service.js
   │  │  └─ ai-vision.service.js
   │  ├─ telegram/
   │  │  └─ telegram-notification.service.js
   │  └─ meta/
   │     └─ instagram-webhook.service.js
   ├─ models/
   │  ├─ product.model.js
   │  ├─ customer.model.js
   │  ├─ order.model.js
   │  ├─ conversation.model.js
   │  ├─ handoff.model.js
   │  └─ admin.model.js
   ├─ middleware/
   │  ├─ auth.middleware.js
   │  ├─ error.middleware.js
   │  ├─ not-found.middleware.js
   │  └─ ...
   ├─ validators/
   │  ├─ product.validator.js
   │  ├─ order.validator.js
   │  ├─ customer.validator.js
   │  ├─ conversation.validator.js
   │  └─ handoff.validator.js
   ├─ integrations/
   │  ├─ meta/
   │  │  └─ meta.client.js
   │  ├─ telegram/
   │  │  └─ telegram.client.js
   │  ├─ ai/
   │  │  └─ openai.client.js
   │  └─ cloudinary/
   │     └─ cloudinary.client.js
   └─ utils/
      ├─ slugify.js
      ├─ logger.js
      ├─ date.js
      └─ ...
```

## Responsibility Breakdown

### `routes`

Only define endpoint paths and connect them to controllers.

### `controllers`

Handle:

- `req`
- `res`
- `next`
- response formatting
- service calls

### `services`

Handle:

- business logic
- cross-entity workflows
- AI flow
- order logic
- handoff logic

### `models`

Handle:

- database schema
- indexes
- persistence structure

### `middleware`

Handle:

- authentication
- common request handling
- error handling

### `validators`

Handle:

- request body validation
- query validation
- parameter validation

### `integrations`

Handle external systems:

- Meta / Instagram
- Telegram
- AI provider
- Cloudinary

### `utils`

Handle:

- reusable helper functions
- formatting helpers
- shared small logic

### `scripts`

Handle:

- one-time scripts
- maintenance scripts
- CLI execution helpers

### `seeders`

Handle:

- initial or sample database content
- test catalog data

## Why This Structure Fits Bibs Better

This structure is stronger for Bibs because the project is not only a simple CRUD backend.

It also includes:

- AI orchestration
- DM workflows
- alerting workflows
- product recommendation logic
- external platform integration

That means separation becomes more important over time.

## Recommended Refactor Priority

If we refactor toward this structure, the most important steps should be:

1. add `controllers`
2. add `validators`
3. create `integrations`
4. separate AI and Telegram services into their own service folders
5. move seed logic toward `seeders`

## Final Recommendation

For a full-scale Bibs project, this folder structure is much more suitable than the current lighter backend structure.

## Short Operation Gist

Final backend structure gist:

- larger Bibs backend should use `routes + controllers + services + models + middleware + validators + integrations + utils + seeders`
- this is the stronger long-term target architecture

## Backend Refactor Toward Strong Structure

## What Was Done In This Refactor Step

The backend has now started moving from the lighter structure toward the stronger long-term architecture.

This first refactor phase introduced:

- `controllers`
- `validators`
- `integrations`

## New Folders Added

New backend folders/files were added for:

- `src/controllers/`
- `src/validators/`
- `src/integrations/`

## Controller Layer Added

Controller files were created for:

- products
- orders
- customers
- conversations
- handoffs
- auth
- uploads
- health

The route files now call controller functions instead of calling service logic directly.

## Validator Layer Added

Validator files were scaffolded for:

- products
- orders
- customers
- conversations
- handoffs

At this stage, the validators are structural placeholders so the architecture is ready for real validation rules in the next phase.

## Integrations Layer Added

Integration client placeholders were added for:

- Meta
- Telegram
- OpenAI
- Cloudinary

This is important because those external systems should not stay mixed into the core business logic later.

## Route Refactor Result

The route layer is now cleaner because routes mostly:

- define endpoint paths
- attach validators
- call controllers

This is much closer to the long-term target structure.

## Verification Result

The refactored route/controller structure loaded successfully in Node verification.

After restarting the backend:

- `GET /api/health` worked
- `GET /api/products` returned `200`

This confirms the controller refactor did not break the working API baseline.

## Practical Meaning

This was the right first refactor step because it improves structure without rewriting the whole backend at once.

The backend is now more prepared for:

- bigger workflows
- better validation
- better external integration boundaries
- cleaner long-term growth

## Short Operation Gist

Refactor gist:

- controller layer is now real
- validator and integration folders now exist
- routes are cleaner
- backend still runs after the refactor

## Multilingual Website Requirement

## Current Language Decision

The website should support these three languages:

- `Azerbaijani (az)`
- `Russian (ru)`
- `English (en)`

## What This Means

This is now a core project requirement, not an optional future enhancement.

The customer-facing website should be designed from the start to support:

- language switching
- translated UI text
- translated product presentation where needed
- localized navigation and page labels

## Priority

For the current project direction:

- `store-web` must be multilingual
- `admin-web` can stay single-language at first if needed

This is because the customer website is public-facing and needs proper language support earlier.

## Technical Meaning

The frontend should later be structured to support:

- locale-based routing or locale-aware UI
- translation dictionaries
- shared translation keys
- product fields that may require multilingual content

Examples:

- product name
- product description
- category label
- button text
- checkout labels

## Business Meaning

This is especially important because your customer audience may include:

- Azerbaijani-speaking customers
- Russian-speaking customers
- English-speaking customers

So multilingual support improves:

- usability
- trust
- conversion

## Recommended Direction

When we build `store-web`, we should do it with multilingual structure from the beginning instead of trying to retrofit it later.

## Short Operation Gist

Language gist:

- website must support `az`, `ru`, and `en`
- multilingual support is now an official project requirement
- `store-web` should be built with this in mind from the start

## AI Sales Logic Strategy

## Main Sales Behavior

The Instagram AI should work like a real sales assistant, not just a chatbot.

Its main behavior should be:

1. understand the customer's request
2. search the real product database
3. check stock status
4. answer in text
5. send the website link for the matching product

## Input Types The AI Must Handle

The AI should support:

- normal text questions
- screenshot from Instagram DM
- screenshot from an Instagram post
- product image sent by the customer

## Exact Match Strategy

If the customer asks for a specific product and it is available, the AI should:

- confirm availability
- mention the relevant product details
- send the website link

Example logic:

Customer asks:

- `Do you have Bibs Studio for 4 month baby in red color?`

AI should try to identify:

- product type
- model or collection
- age range
- color
- stock status

If found in stock:

- answer positively
- send the correct product link

## Out Of Stock Strategy

If the exact product is not in stock, the AI should not stop at `no`.

Instead, it should:

1. explain that the exact requested product is unavailable
2. suggest the closest in-stock alternatives
3. send links for those alternatives

Example:

If the customer wants:

- blue `studio` pacifier

and that exact color is unavailable, the AI should answer like:

- this exact product is currently out of stock
- but we have similar `studio` pacifiers in other available colors
- here are the links

## Screenshot Matching Strategy

If the customer sends a screenshot or image, the AI should:

1. analyze the image
2. compare it with product data
3. try to identify the closest matching product
4. check stock
5. answer with:
   - exact link if found
   - alternatives if unavailable

## Important Business Rule

The AI must always answer from real data only.

It must rely on:

- product catalog
- stock data
- product attributes
- website links

It must not invent:

- fake stock availability
- fake colors
- fake sizes
- fake product matches

## Buy Intent Strategy

When the user clearly wants to buy, the flow should change.

The intended behavior is:

1. customer shows clear buy intent
2. Instagram bot sends a Telegram alert to your father
3. your father opens Instagram
4. your father continues the conversation manually by himself

## Meaning Of This Buy Intent Flow

In this project, the bot helps with:

- product discovery
- stock checking
- product links
- initial conversation support

But once the customer reaches a real buying moment, the human takes over.

This is good for your business because:

- human closing can increase trust
- your father keeps control over final customer communication
- order and delivery details can be handled manually

## Telegram Buy Alert Rule

When buy intent is detected, Telegram should be used as the alert channel to your father.

The message should notify him that:

- a customer wants to buy
- manual continuation is needed
- he should open Instagram and continue the chat

## Practical End-To-End Flow

The intended Instagram sales flow is:

1. customer sends text or screenshot
2. AI identifies the requested product
3. AI checks stock
4. AI sends product link or alternative links
5. customer shows buy intent
6. Telegram alert is sent to your father
7. your father opens Instagram and continues manually

## Short Operation Gist

AI sales gist:

- AI finds products from real stock
- AI sends exact product links when available
- AI suggests alternatives when exact stock is unavailable
- when customer wants to buy, Telegram alerts your father
- your father then continues the Instagram conversation manually

## Product Attributes For AI Matching

## Purpose

To make the Instagram AI reliable, the product catalog must contain structured attributes that help with:

- exact matching
- screenshot matching
- color matching
- age matching
- stock-aware replies
- similar-product fallback

## Core Matching Principle

The AI should not depend only on the product title.

It should be able to match products using multiple attributes together.

Example:

Customer asks:

- `Do you have Bibs Studio for 4 month baby in red color?`

The AI should match using:

- category
- collection/model
- age range
- color
- stock

## Recommended Product Attribute Groups

### 1. Identity Fields

These fields identify the product clearly.

Recommended fields:

- `name`
- `slug`
- `brand`
- `category`
- `subCategory`
- `productFamily`
- `productLine`

Examples:

- `brand`: `Bibs`
- `category`: `pacifier`
- `productFamily`: `studio`

## Why Identity Fields Matter

They help the AI understand the product’s core type and brand grouping.

## 2. Variant Fields

These fields define the specific variation the customer may ask for.

Recommended fields:

- `color`
- `colors`
- `size`
- `ageRange`
- `material`
- `flowType`
- `packSize`

Examples:

- `color`: `red`
- `ageRange`: `0-6 months`
- `material`: `silicone`
- `flowType`: `medium`

## Why Variant Fields Matter

Most customer questions are actually about variants, not just the base product.

Example:

- same pacifier model
- different color
- different baby age range

## 3. Search Support Fields

These fields help AI and backend search work better.

Recommended fields:

- `tags`
- `keywords`
- `aliases`
- `instagramKeywords`

Examples:

- `aliases`: `["emzik", "pacifier", "soother"]`
- `keywords`: `["studio", "red", "4 month", "0-6 months"]`

## Why Search Support Fields Matter

Customers describe products in different ways.

One customer may write:

- `pacifier`

Another may write:

- `emzik`

Another may write:

- `soska`

These fields help the AI map all of them to the same product type.

## 4. Stock And Commerce Fields

These fields control whether the AI should offer the product or suggest alternatives.

Recommended fields:

- `stockStatus`
- `stockQuantity`
- `price`
- `currency`
- `websiteUrl`
- `isActive`

## Why Stock Fields Matter

The AI must know:

- whether a product can still be offered
- whether it should switch to alternative suggestions

## 5. Similarity Fields

These are very important for fallback recommendations.

Recommended fields:

- `similarGroup`
- `styleGroup`
- `collection`
- `alternativeProductIds`

Examples:

- all `studio` pacifiers can belong to one similarity group
- exact color unavailable -> suggest other colors from same group

## Why Similarity Fields Matter

This is what enables:

- `we do not have this exact red one`
- `but we have similar Studio pacifiers in blue, beige, and ivory`

without random guessing

## 6. Image Matching Fields

These fields support screenshot or product-image matching.

Recommended fields:

- `imageUrls`
- `coverImageUrl`
- `imageLabels`
- `visualKeywords`

Examples:

- `imageLabels`: `["round shield", "red pacifier", "studio style"]`
- `visualKeywords`: `["bibs studio red pacifier"]`

## Why Image Fields Matter

When the user sends a screenshot, the AI should compare:

- visual appearance
- known product images
- catalog labels

to find the closest result

## Recommended Future Schema Additions

The current product model should later evolve to support fields like:

- `subCategory`
- `productFamily`
- `productLine`
- `ageRange`
- `material`
- `keywords`
- `aliases`
- `similarGroup`
- `alternativeProductIds`
- `imageLabels`
- `visualKeywords`

## Matching Priority Strategy

The AI should use this logic order:

1. exact product match
2. exact variant match
3. exact family/model match with different color or size
4. similar in-stock alternatives
5. human handoff if confidence is low

## Example Matching Logic

Customer asks:

- `Do you have Bibs Studio red pacifier for 4 month baby?`

The system should try:

1. category = pacifier
2. brand = Bibs
3. family/model = Studio
4. ageRange = 0-6 months
5. color = red
6. stockStatus = in_stock

If no exact match:

1. search same `Studio` group
2. keep same age range
3. find other in-stock colors
4. respond with closest alternatives

## Language Support Consideration

Because the website must support:

- `az`
- `ru`
- `en`

the matching system should eventually support multilingual values for:

- names
- aliases
- keywords
- descriptions

This is especially important for AI understanding customer text in different languages.

## Business Rule

The catalog must be structured for AI use, not just for visual display on the website.

That means each product should be easy to:

- identify
- compare
- filter
- recommend
- replace with alternatives

## Final Recommendation

For the next data-model evolution, the most important new AI-friendly fields are:

1. `productFamily`
2. `ageRange`
3. `keywords`
4. `aliases`
5. `similarGroup`
6. `alternativeProductIds`
7. `imageLabels`
8. `visualKeywords`

## Short Operation Gist

AI attribute gist:

- product title alone is not enough
- AI needs structured variant, stock, similarity, and image fields
- this is what will let the bot suggest exact and alternative products correctly

## Product Model Update For AI Matching Result

The backend `Product` model has now been extended with real AI-friendly matching fields.

## Updated Files

Updated backend files:

- `backend-api/src/models/product.model.js`
- `backend-api/src/services/product.service.js`
- `backend-api/scripts/seed-products.js`

## New Schema Capabilities

The product model now supports additional AI-oriented fields such as:

- `subCategory`
- `productFamily`
- `productLine`
- `productCollection`
- `keywords`
- `aliases`
- `instagramKeywords`
- `ageRange`
- `material`
- `flowType`
- `packSize`
- `similarGroup`
- `styleGroup`
- `alternativeProductIds`
- `imageLabels`
- `visualKeywords`

## Service Layer Improvements

The product service was also updated so it can now:

- normalize the new AI matching arrays
- normalize matching-related string fields
- support extra filters such as:
  - `productFamily`
  - `collection`
  - `color`
  - `material`

## Seed Data Update

The sample product seed data was upgraded to include the new matching fields.

That means the existing test products are now much closer to how real AI-ready product records should look.

## Cleanup Done

During verification, the field name `collection` triggered a Mongoose reserved-key warning.

That field was renamed safely to:

- `productCollection`

This avoids future schema instability.

## Verification Result

The updated product model loaded successfully and the product seed script completed successfully again.

Observed result:

- model verification passed
- sample products were reseeded into MongoDB

## Practical Meaning

This is an important evolution of the product catalog because the data is now becoming usable not only for:

- website display

but also for:

- smarter AI matching
- color/variant filtering
- age-based product matching
- screenshot-related fallback logic
- similar-product recommendation

## Short Operation Gist

AI model update gist:

- product schema is now more AI-ready
- sample products include matching fields
- backend is better prepared for exact and alternative product suggestions

## MongoDB Atlas Decision Guide

## Short Answer

Yes, you should use **your own MongoDB database** for this project.

For your current stage, the easiest and best choice is:

- `MongoDB Atlas`

## Why Atlas Is A Good Choice For You

Atlas is good for your project because:

- you already have an account
- you do not need to install MongoDB manually first
- it is easier for beginners
- it gives you a ready cloud database
- it works well for local development and later deployment

## Best Choice Right Now

For your MVP, I recommend:

1. create one Atlas project
2. create one cluster
3. create one database for `Bibs`
4. connect your backend using the Atlas connection string

## What "Create Your Own MongoDB" Means

It does **not** mean building MongoDB software yourself.

It means:

- create your own database space in Atlas
- get your own connection string
- use that connection string in your `.env`

## Simple Atlas Setup Flow

### 1. Log In To MongoDB Atlas

Open your Atlas account and create or open a project.

Suggested project name:

- `Bibs`

### 2. Create A Cluster

Choose:

- free tier if available

That is enough for MVP development.

### 3. Create A Database User

You will create:

- username
- password

Save them carefully because they go into the connection string.

### 4. Add IP Access

For easy local setup, Atlas usually requires IP allowlisting.

For early development, many people use:

- `0.0.0.0/0`

This means access from anywhere.

For MVP development this is acceptable if your password is strong, but later you should restrict it more.

### 5. Get The Connection String

Atlas gives a connection string that looks similar to:

```env
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/bibs?retryWrites=true&w=majority
```

You replace:

- `USERNAME`
- `PASSWORD`
- database name `bibs`

### 6. Put It Into `.env`

Your local `.env` should then contain:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=your_atlas_connection_string_here
STORE_WEB_URL=http://localhost:3000
ADMIN_WEB_URL=http://localhost:3001
JWT_SECRET=change_this_to_a_real_secret
```

## How You Use It In This Project

Once `MONGODB_URI` is set:

1. backend reads it
2. backend connects to Atlas
3. seed script inserts products
4. API starts using that real cloud database

So your project flow becomes:

- Atlas stores your data
- backend connects to Atlas
- website and Instagram logic use the backend

## My Recommendation

For you, the best path is:

- use `MongoDB Atlas` now
- do not install local MongoDB first unless you want offline-only development later

Atlas is simpler for your case.

## Short Operation Gist

Atlas gist:

- yes, create your own database in Atlas
- Atlas is easier than local MongoDB for your current stage
- put the Atlas connection string into `.env`
- then run seed and backend

## Real Validator Layer Added

## What Was Upgraded

The placeholder validator layer has now been upgraded into a real request validation layer.

Updated files:

- `backend-api/src/validators/validation.helpers.js`
- `backend-api/src/validators/product.validator.js`
- `backend-api/src/validators/order.validator.js`
- `backend-api/src/validators/customer.validator.js`
- `backend-api/src/validators/conversation.validator.js`
- `backend-api/src/validators/handoff.validator.js`
- `backend-api/src/middleware/error.middleware.js`

## What The Validators Now Do

The backend now validates request payloads before they reach the controllers and services.

That means invalid data is rejected earlier for:

- products
- orders
- customers
- Instagram webhook payloads
- manual replies
- handoffs

## Product Validation

The product validator now checks important fields such as:

- required create fields
- numeric values like price and stock
- URL fields like website and image URLs
- arrays like tags, colors, keywords, aliases
- AI-related fields such as `alternativeProductIds`

This helps protect the catalog from bad admin input and keeps AI matching data cleaner.

## Order Validation

The order validator now checks:

- that `items` exists and is not empty
- that each item has enough product identity data
- that quantity and price values are valid
- that customer information exists when `customerId` is missing
- that `source`, `deliveryMethod`, and `status` fit allowed values

This is especially important because orders may come from:

- website checkout
- Instagram manual flow
- admin entry

## Customer Validation

The customer validator now ensures that a customer has at least one real identifier, such as:

- full name
- phone
- Instagram user id
- Instagram username

This prevents creating empty customer documents that are not useful for operations.

## Conversation Validation

The conversation validator now checks:

- Instagram webhook payload has a thread id
- webhook payload has Instagram identity
- webhook payload has text or image
- manual replies contain text or image
- reply sender/type values are valid
- optional AI confidence stays between `0` and `1`

This matters because the AI and handoff flows depend on clean conversation input.

## Handoff Validation

The handoff validator now checks:

- valid customer id
- valid conversation id
- allowed handoff reason
- allowed status and priority values
- valid admin ids for assignment or resolution fields

This keeps the human-escalation layer more reliable.

## Error Response Improvement

The error middleware now includes validator error details in the response when validation fails.

So client-facing `400` responses can now return:

- top-level message
- detailed validation errors array

This is better for:

- admin panel form feedback
- frontend debugging
- future integration testing

## Why We Use `validators`

The `validators` folder exists to protect the system before business logic runs.

Its role is:

- reject bad input early
- keep controllers thinner
- stop invalid requests before they touch services or MongoDB
- make API rules explicit and reusable

In Bibs specifically, validators are important because data can come from multiple places:

- admin forms
- website forms
- Instagram webhook payloads
- AI workflow payloads

Without validators, messy or incomplete data can create:

- broken products
- unusable order requests
- bad conversation records
- unstable handoff logic

## Why We Use `integrations`

The `integrations` folder exists to isolate external systems from the core app logic.

Its role is:

- keep third-party API code separate
- keep controllers and services cleaner
- make external providers easier to replace later
- reduce coupling between business logic and provider-specific code

In Bibs, the integrations layer is the correct place for:

- Meta / Instagram API code
- Telegram alert logic
- OpenAI or other AI provider client logic
- Cloudinary upload logic

This matters because external systems change often:

- API tokens change
- request formats change
- provider-specific errors happen
- one provider may be replaced with another later

If this code stays mixed inside services, the backend becomes much harder to maintain.

## Practical Architecture Meaning

The intended long-term backend flow is now:

1. route receives request
2. validator checks request shape
3. controller handles HTTP layer
4. service runs business logic
5. integration talks to external platform if needed
6. model saves or reads data

This is much safer for a bigger Bibs system than sending everything directly from routes into services.

## Verification Result

The validator layer loaded successfully in Node checks and valid versus invalid payload tests behaved correctly.

The backend also restarted successfully after the validator upgrade.

## Short Operation Gist

Validator gist:

- request validation is now real, not placeholder
- bad payloads are blocked earlier
- error responses can now include validation details

Architecture gist:

- `validators` protect input before business logic
- `integrations` isolate external APIs like Telegram, Meta, OpenAI, and Cloudinary
- this makes the backend stronger for the larger Bibs project

## AI Provider Cost Decision

## Cost Concern

OpenAI API usage is not free, so it should not be treated as the default cheapest AI provider for Bibs.

This matters because the project may later use AI for:

- Instagram DM replies
- screenshot understanding
- product matching
- fallback recommendations

These can become frequent operations, so provider cost matters.

## Current Practical Decision

For Bibs, the AI layer should be designed as:

- provider-agnostic
- swappable
- cost-aware

That means we should not lock the whole project too tightly to OpenAI-only logic.

## Recommended Architecture Meaning

The backend should keep AI provider calls behind the `integrations/ai` layer, so later we can:

- start with one provider
- compare costs
- switch models
- replace the provider if needed

without rewriting the whole backend business logic.

## OpenAI Pricing Direction

As checked from OpenAI's official pricing pages on `April 12, 2026`, API usage is billed by usage, not free.

Examples from OpenAI's official pricing pages:

- `GPT-5.4`: `$2.50 / 1M input tokens` and `$15.00 / 1M output tokens`
- `GPT-5.4 mini`: `$0.75 / 1M input tokens` and `$4.50 / 1M output tokens`
- `GPT-5.4 nano`: `$0.20 / 1M input tokens` and `$1.25 / 1M output tokens`

This confirms the user's concern is valid: OpenAI may be strong technically, but it is not automatically the most cost-friendly choice.

## Final Recommendation

The best direction for Bibs is:

- keep AI integration abstracted
- choose models carefully
- optimize for low-cost inference where possible
- reserve more expensive models for harder cases only

## Short Operation Gist

AI cost gist:

- OpenAI API is paid, not free
- the cost concern is valid
- Bibs should keep AI provider logic swappable through `integrations/ai`
- cost-friendly model/provider strategy is the better long-term approach

## Hugging Face / Qwen Decision

## Short Answer

Yes, Bibs can use open models from Hugging Face such as Qwen.

This is a valid direction, especially if cost control is important.

## Important Distinction

There are two different things:

1. model weights being open or free to use
2. inference or hosting being free

These are not the same.

## What Can Be Free

Many Qwen models on Hugging Face are published under permissive licenses such as Apache 2.0.

That means the model itself can often be:

- downloaded
- self-hosted
- used commercially

depending on the exact model license

## What Is Usually Not Free

Running the model still costs something.

The cost comes from:

- GPU or CPU hardware
- cloud compute
- memory requirements
- electricity or hosting bills

If the model is hosted through Hugging Face Inference Providers or dedicated Inference Endpoints, Hugging Face pricing is still usage-based or hourly, not fully free for production use.

## Practical Meaning For Bibs

Using Qwen can still be cheaper than using a premium hosted API, but only if we choose the setup carefully.

Possible paths:

### Path 1: Self-Host Small Qwen Model

Good for:

- low-cost text tasks
- product Q and A
- simple intent classification

Tradeoff:

- you manage infrastructure

### Path 2: Use Hosted Hugging Face Inference

Good for:

- quick experimentation
- faster integration

Tradeoff:

- still usage-based
- not truly free at scale

### Path 3: Hybrid Strategy

Good for Bibs:

- small cheaper model for common product questions
- stronger model only for screenshot or hard cases

This is likely the best long-term cost/performance strategy.

## Best Fit For Bibs

For your project, the most realistic direction is:

- use open-model architecture support
- do not lock the backend to OpenAI
- keep `integrations/ai` provider-agnostic
- choose small or self-hosted models for common tasks when possible
- use stronger paid models only when needed

## Special Note About Screenshot Matching

The screenshot use case is heavier than normal text chat.

Text-only product Q and A may work with a smaller cheaper model.

But image understanding usually needs:

- vision-capable model
- more compute
- more memory

So this part is less likely to stay fully free in a serious production setup.

## Short Operation Gist

Hugging Face / Qwen gist:

- yes, we can use Qwen models
- model access can be open and permissive
- hosting/inference is still not automatically free
- for Bibs, a hybrid and provider-agnostic AI setup is the best architecture

## Telegram Integration Base

## What Was Implemented

The Telegram integration is no longer just a placeholder.

Updated files:

- `backend-api/src/integrations/telegram/telegram.client.js`
- `backend-api/src/services/handoff.service.js`
- `.env.example`

## Telegram Client Capabilities

The Telegram integration base now supports:

- env-based configuration
- enable/disable switch
- message sending through Telegram Bot API
- safe HTML message formatting
- handoff alert message builder

## Environment Variables

The project template now includes Telegram-related env fields:

- `TELEGRAM_ENABLED`
- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`
- `TELEGRAM_API_BASE_URL`

This makes the integration configurable without hardcoding secrets in code.

## Handoff Alert Flow

The handoff service now tries to send a Telegram alert when a new handoff is created.

Current behavior:

1. handoff is created in database
2. conversation is marked as waiting for human
3. Telegram integration tries to send alert
4. if Telegram fails, the backend does not crash
5. the handoff still succeeds and is saved

This is the correct behavior because Telegram should help operations, not block core business flow.

## Message Purpose

The current Telegram alert format is designed to notify your father about human-required cases.

It includes:

- customer name
- Instagram username
- phone
- reason
- priority
- conversation status
- summary

and a clear instruction to open Instagram and continue manually

## Why This Is A Good Base

This is a strong integration base because:

- Telegram logic is isolated in `integrations`
- business logic stays mainly in services
- the backend remains resilient if Telegram is not configured yet
- the alert formatter can later be reused for:
  - buy intent alerts
  - manual follow-up alerts
  - delivery exception alerts

## What This Is Not Yet

This is the integration base, not the full Telegram workflow yet.

Still missing later:

- buy-intent specific Telegram alerts
- richer templates
- deep links to admin panel or Instagram case references
- retry or queue logic if needed

## Verification Result

The Telegram client and handoff service loaded successfully in Node verification.

The current integration reports:

- provider loaded
- enabled by default
- not configured until real bot token and chat id are added

This confirms the integration base is ready without forcing credentials immediately.

## Short Operation Gist

Telegram gist:

- Telegram integration is now real, not placeholder
- handoff creation can now trigger Telegram alerts
- missing Telegram credentials will not break the backend
- this is the correct base for later father-notification workflows

## Telegram Credential Setup

## Current State

The Telegram integration code is ready, but the real credentials are still missing.

The real `.env` now includes these fields:

- `TELEGRAM_ENABLED=true`
- `TELEGRAM_BOT_TOKEN=`
- `TELEGRAM_CHAT_ID=`
- `TELEGRAM_API_BASE_URL=https://api.telegram.org`

## What We Need Next

To make Telegram alerts actually work, we need two real values:

1. bot token
2. chat id

## How To Get The Bot Token

Use Telegram's official bot flow:

1. open Telegram
2. search for `@BotFather`
3. send `/newbot`
4. choose bot name
5. choose bot username
6. copy the generated bot token

That token goes into:

- `TELEGRAM_BOT_TOKEN`

## How To Get The Chat ID

After the bot is created:

1. open a chat with your new bot
2. send any message like `hello`
3. then use a Telegram API call to inspect updates

Example:

```text
https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates
```

In the JSON response, find:

- `message.chat.id`

That value goes into:

- `TELEGRAM_CHAT_ID`

## Important Practical Rule

Your father or the target Telegram account must message the bot at least once before the bot can usually send messages to that chat.

## After Credentials Are Added

Once the token and chat id are added:

1. restart backend
2. create a handoff
3. Telegram alert should be sent automatically

## Short Operation Gist

Telegram credential gist:

- code is ready
- `.env` is now prepared
- real bot token and chat id are still needed
- after adding them, Telegram alerts can become live

## Telegram Live Configuration Result

## Result

The Telegram integration is now configured with real credentials and has been tested successfully.

## What Was Confirmed

The backend confirmed:

- Telegram provider loaded
- Telegram integration enabled
- bot token present
- chat id present
- real test message sent successfully

## Practical Meaning

This means the Bibs backend can now send real Telegram alerts to your target chat.

So the notification base for your father is now live, not only planned.

## Current Capability

At this point, the backend can already use Telegram for:

- handoff alerts
- future buy-intent alerts
- future manual follow-up alerts

## Next Logical Use

The strongest next Telegram-related feature would be:

- buy-intent detection -> Telegram alert to your father

because that matches your real business workflow closely

## Short Operation Gist

Telegram live gist:

- real Telegram credentials are configured
- real Telegram test message worked
- Bibs backend can now send live alerts to your father's chat

## Buy-Intent Telegram Alert

## What Was Implemented

The backend now has a real buy-intent alert flow connected to Telegram.

Updated files:

- `backend-api/src/models/conversation.model.js`
- `backend-api/src/integrations/telegram/telegram.client.js`
- `backend-api/src/validators/conversation.validator.js`
- `backend-api/src/controllers/conversation.controller.js`
- `backend-api/src/routes/conversation.routes.js`
- `backend-api/src/services/conversation.service.js`

## New Conversation Capability

The conversation model now supports buy-intent state fields:

- `buyIntentStatus`
- `buyIntentDetectedAt`
- `fatherNotifiedAt`
- `buyIntentSummary`

This lets the system remember that a customer reached the buying stage.

## New API Endpoint

New endpoint:

- `POST /api/conversations/:id/buy-intent`

Purpose:

- mark that the customer wants to buy
- save buy-intent summary in the conversation
- trigger Telegram alert to your father

## What The Endpoint Accepts

The buy-intent payload can include:

- `summary`
- `productLinks`
- `productIds`
- `markHandled`

This makes it flexible for future AI or admin flows.

## Telegram Alert Flow

The current flow now works like this:

1. customer shows clear buying intent
2. backend marks the conversation as buy-intent detected
3. backend sends Telegram message to your father
4. if Telegram succeeds, conversation becomes `father_notified`
5. your father opens Instagram and continues manually

## Why This Fits Bibs Well

This matches your business exactly because:

- AI or backend can help until the customer is ready
- the human takes over at the final commercial step
- your father stays in control of the final Instagram chat

## Verification Result

The buy-intent feature was tested successfully against a real conversation.

Observed result:

- conversation updated successfully
- `buyIntentDetectedAt` saved
- `buyIntentStatus` became `father_notified`
- `fatherNotifiedAt` saved
- real Telegram message was delivered successfully

## Practical Meaning

The project can now already support this real workflow:

- customer asks on Instagram
- system helps with product information
- customer decides to buy
- Telegram notifies your father immediately
- your father continues in Instagram by himself

## Short Operation Gist

Buy-intent gist:

- buy intent is now a real backend action
- Telegram alert is sent automatically
- conversation stores the notification state
- this is now a live working part of Bibs

## Instagram To Telegram Workflow Explanation

## Main Idea

The current backend separates the workflow into layers:

1. `routes`
2. `controllers`
3. `services`
4. `models`
5. `integrations`

This means the Instagram-to-Telegram flow does not happen inside one file.

Instead, each layer handles one responsibility.

## Incoming Instagram Message Flow

When Instagram sends a webhook payload, the request enters:

- `POST /api/conversations/instagram/webhook`

This route exists in:

- `backend-api/src/routes/conversation.routes.js`

The route uses:

- webhook validator
- webhook controller

## Route Layer Responsibility

The route layer only decides:

- which endpoint exists
- which validator runs first
- which controller handles the request

So the route is the entry point, not the place where business logic lives.

## Controller Layer Responsibility

The controller receives the validated request and calls the service.

For Instagram webhook, the controller calls:

- `processInstagramWebhook(req.body)`

For buy intent, the controller calls:

- `markConversationBuyIntent(req.params.id, req.body)`

Controllers mainly do:

- receive request
- call service
- send JSON response
- forward errors to middleware

## Service Layer Responsibility

The service layer is where the real workflow happens.

For webhook processing, the service:

1. finds or creates the customer
2. finds or creates the conversation
3. stores the incoming Instagram message
4. updates timestamps and AI-related fields

For buy intent, the service:

1. loads the conversation
2. updates buy-intent fields
3. optionally stores matched product ids
4. calls Telegram integration
5. if Telegram succeeds, marks father as notified

## Model Layer Responsibility

The model layer stores the conversation state in MongoDB.

The `Conversation` model now stores:

- normal DM messages
- status
- handoff state
- buy intent state
- buy intent timestamps
- father notification timestamp

This is important because the notification state should not live only in memory.

It should be saved in the database so admin and backend can inspect it later.

## Integration Layer Responsibility

The `integrations` layer handles external providers.

For Telegram, the integration does:

- read env config
- build Telegram API request
- send `sendMessage`
- format Telegram-safe HTML

This is correct because Telegram-specific code should not be mixed into conversation or order business logic.

## Current Buy Intent Code Path

The current live path is:

1. client calls `POST /api/conversations/:id/buy-intent`
2. route validates payload
3. controller calls `markConversationBuyIntent`
4. service updates conversation document
5. service calls `notifyBuyIntentDetected`
6. Telegram integration builds message
7. Telegram Bot API receives `sendMessage`
8. conversation is updated to `father_notified`

## Handoff Path

There is also a second Telegram path:

1. handoff is created
2. handoff service updates conversation to `waiting_human`
3. handoff service calls `notifyHandoffCreated`
4. Telegram message is sent

So Telegram currently has two notification entry points:

- handoff alerts
- buy-intent alerts

## Why This Structure Is Good

This structure is good because:

- routes stay small
- controllers stay thin
- services hold workflow logic
- models hold state
- integrations isolate third-party APIs

This makes it much easier to grow later when Instagram AI, Telegram, and product logic become larger.

## Short Operation Gist

Workflow gist:

- Instagram enters through `conversation` routes
- services save conversation/customer state in MongoDB
- when buying intent or handoff happens, the service calls Telegram integration
- Telegram sends the message to your father's chat

## Real Worked Example: Conversation To Telegram

## Example Scenario

Use this real conversation example:

- customer asked for `225 ml bottle`
- admin replied manually
- later the conversation was marked as buy intent
- Telegram alert was sent to your father's chat

Real conversation id used in testing:

- `69db3adb93f358c88311d201`

## Step 1: Conversation Already Exists

The conversation document stored in MongoDB includes:

- Instagram thread id
- customer data
- message history
- AI intent

This is the state before buy-intent notification happens.

## Step 2: Buy Intent Endpoint Is Called

The request goes to:

- `POST /api/conversations/:id/buy-intent`

Example payload:

```json
{
  "summary": "Customer wants to buy the pacifier and continue in Instagram.",
  "productLinks": [
    "https://bibs.az/products/test-product"
  ]
}
```

## Step 3: Route Receives The Request

In `conversation.routes.js`, the route is:

```js
router.post("/:id/buy-intent", validateBuyIntentPayload, markConversationBuyIntentController);
```

Meaning:

1. validate payload
2. call controller

## Step 4: Controller Forwards To Service

In `conversation.controller.js`:

```js
async function markConversationBuyIntentController(req, res, next) {
  try {
    const result = await markConversationBuyIntent(req.params.id, req.body);
    res.json(result);
  } catch (error) {
    next(error);
  }
}
```

Meaning:

- the controller does not contain Telegram logic
- it forwards to the service

## Step 5: Service Updates The Conversation

In `conversation.service.js`, this happens:

```js
conversation.buyIntentDetectedAt = detectedAt;
conversation.buyIntentSummary = payload.summary ? String(payload.summary).trim() : "";
conversation.buyIntentStatus = payload.markHandled === true ? "handled" : "detected";
await conversation.save();
```

Meaning:

- the backend records the buy-intent state first
- this state is stored in MongoDB

## Step 6: Service Calls Telegram Integration

Still in `conversation.service.js`:

```js
telegramResult = await notifyBuyIntentDetected(conversation, {
  summary: conversation.buyIntentSummary,
  productLinks: payload.productLinks
});
```

Meaning:

- the service decides that notification should happen
- actual Telegram API logic is delegated to the integration layer

## Step 7: Telegram Integration Builds The Message

In `telegram.client.js`, the buy-intent message is built by:

```js
function buildBuyIntentAlertMessage(conversation, options = {}) {
```

That builder creates a message with:

- customer name
- Instagram username
- phone
- conversation status
- summary
- product links

## Step 8: Telegram Integration Sends The Message

In `telegram.client.js`, sending happens here:

```js
const response = await fetch(
  `${client.apiBaseUrl}/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  }
);
```

Meaning:

- bot token is read from `.env`
- chat id is read from `.env`
- Telegram Bot API receives the message

## Step 9: Service Marks Father As Notified

If Telegram succeeds, the service updates the conversation again:

```js
conversation.buyIntentStatus = "father_notified";
conversation.fatherNotifiedAt = new Date();
await conversation.save();
```

Meaning:

- the database remembers that your father was already notified
- later admin logic can use that state

## Step 10: Final Response Returned

The API returns a response containing:

- updated conversation
- Telegram result
- success message

Observed real result from testing:

- `buyIntentStatus`: `father_notified`
- `fatherNotifiedAt`: saved
- Telegram `ok: true`

## Practical Meaning

So the real flow is:

1. conversation exists from Instagram
2. system decides customer wants to buy
3. buy-intent endpoint is called
4. conversation is updated
5. Telegram sends alert
6. conversation stores notification result
7. your father opens Instagram and continues manually

## Short Operation Gist

Worked example gist:

- the conversation is first saved in MongoDB
- buy intent is then marked through a dedicated endpoint
- service calls Telegram integration
- Telegram sends real message
- conversation stores `father_notified` state

## Admin UI For Buy Intent

## What Was Added

The admin dashboard now shows buy-intent state as part of the live operations UI.

Updated files:

- `admin-web/pages/index.jsx`
- `admin-web/pages/conversations.jsx`
- `admin-web/styles/globals.css`

## Dashboard Improvements

The admin home dashboard now includes conversation-related buy-intent metrics:

- total buy-intent conversations
- father-notified conversations

This makes the homepage more useful for quick operational awareness.

## Conversations Page Improvements

The conversations page now shows:

- handoff status chip
- buy-intent status chip
- buy-intent summary block
- father notification timestamp

This means your father or admin can now understand from the UI:

- which conversations need a human
- which conversations are in buying stage
- whether Telegram notification was already sent

## Practical Meaning

The buy-intent flow is no longer only in the backend or Telegram.

Now it is visible in the admin workspace too, which is important for:

- human follow-up
- operational clarity
- debugging
- customer tracking

## Verification Result

The updated admin pages were verified successfully:

- `/` returned `200`
- `/conversations` returned `200`

## Short Operation Gist

Admin UI gist:

- buy intent is now visible in the admin dashboard
- conversations show father-notified state
- Telegram workflow now has matching backend and admin visibility

## Store Web Setup With 3 Languages

## What Was Added

The customer-facing website now has a real multilingual foundation.

Updated or added files:

- `store-web/package.json`
- `store-web/pages/_app.jsx`
- `store-web/pages/index.jsx`
- `store-web/pages/[locale]/index.jsx`
- `store-web/components/store-layout.jsx`
- `store-web/components/locale-switcher.jsx`
- `store-web/components/product-feature.jsx`
- `store-web/lib/api.js`
- `store-web/lib/i18n.js`
- `store-web/styles/globals.css`

## Routing Structure

The store now uses locale-based routes:

- `/az`
- `/ru`
- `/en`

The root route redirects to:

- `/az`

This gives the website a clean multilingual structure from the beginning.

## Current Store Capabilities

The new store foundation now supports:

- locale-aware page rendering
- language dictionaries for interface text
- language switcher
- backend product fetching
- product cards rendered from live backend data

## Design Direction

The store is no longer only a placeholder page.

It now has:

- branded hero section
- multilingual UI copy
- featured product grid
- support explanation section
- locale switch UI

This gives the project a stronger public-facing base while still respecting the existing visual direction.

## Telegram 3-Language Support

Telegram alerts were also adapted to support the same three-language strategy.

Current supported languages for Telegram messaging:

- `az`
- `ru`
- `en`

The Telegram integration now selects text based on:

- `customer.preferredLanguage`
- or fallback locale logic

This is important because the customer-facing communication layer should eventually align with the website language strategy.

## Customer Language Field

The backend customer model now supports:

- `preferredLanguage`

This will help later for:

- bot replies
- Telegram messaging logic
- multilingual customer experience

## Verification Result

The multilingual store pages were verified successfully:

- `/az` returned `200`
- `/ru` returned `200`
- `/en` returned `200`

The store dependencies were also installed successfully.

## Short Operation Gist

Store gist:

- store-web now has a real multilingual base
- the website supports `az`, `ru`, and `en` routes
- product cards already read from backend data

Telegram gist:

- Telegram alerts are now language-aware too
- customer language can later drive bot and notification language

## Product Search Intelligence Upgrade

## What Was Improved

The product search logic was upgraded from a basic filtered list into a more intelligent ranking-based search flow.

Updated file:

- `backend-api/src/services/product.service.js`

## What The New Search Does

The search system now:

- normalizes incoming search text
- tokenizes the query into searchable parts
- scores products across multiple fields
- prefers stronger matches instead of only basic regex filtering
- returns a primary match and alternative suggestions

## Fields Used For Smarter Matching

The ranking now considers fields such as:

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

This makes the search much closer to the future AI product-matching use case.

## New Search Output Shape

`/api/products/search` now returns richer data such as:

- ranked `items`
- `primaryMatch`
- `alternatives`
- `queryAnalysis`
- per-product `matchScore`
- per-product `matchReason`
- per-product `matchSignals`

This is valuable because the future AI flow can use the API result not only to find products, but also to understand how confident the match is.

## Alternative Suggestion Logic

The improved search can now suggest related products when needed.

It tries to keep alternatives relevant using:

- `similarGroup`
- `productFamily`
- `productCollection`
- `category`

This helps the future bot logic respond more like:

- exact product found -> show link
- exact product unavailable -> show closest related alternatives

instead of returning only a flat generic list

## Practical Example

Queries such as:

- `225 ml bottle`
- `studio red pacifier`

now return ranked product matches rather than only raw unstructured list results

## Why This Matters For Bibs

This is important because your AI flow will later depend on backend search to:

- answer text questions
- support screenshot follow-up
- detect strongest product candidate
- suggest alternatives when stock is missing

So smarter search is one of the core foundations of the whole system.

## Verification Result

The upgraded search logic was verified through live queries and direct service checks.

Observed behavior:

- ranked matches returned successfully
- `primaryMatch` returned successfully
- alternative suggestions returned successfully

## Short Operation Gist

Search gist:

- product search is now smarter than simple regex filtering
- search results include ranking and alternative suggestion data
- this makes the backend much more ready for the future Instagram AI flow

## Real Product Listing And Detail Pages

## What Was Added

The store now has a real catalog flow, not only a multilingual landing page.

Added or updated files:

- `store-web/pages/[locale]/products/index.jsx`
- `store-web/pages/[locale]/products/[slug].jsx`
- `store-web/components/product-feature.jsx`
- `store-web/components/store-layout.jsx`
- `store-web/lib/i18n.js`
- `store-web/styles/globals.css`
- `store-web/pages/[locale]/index.jsx`

## New Store Routes

The store now supports real localized catalog routes such as:

- `/az/products`
- `/ru/products`
- `/en/products`
- `/az/products/:slug`
- `/ru/products/:slug`
- `/en/products/:slug`

## Listing Page Role

The listing page now:

- fetches live products from backend
- shows a real catalog view
- keeps locale-aware UI
- gives the customer a proper path from homepage into the store

## Detail Page Role

The product detail page now:

- loads one real product by slug
- shows product description
- shows key attributes
- shows stock state
- shows product price
- shows similar products

This gives the website a more realistic commerce structure instead of only promotional blocks.

## Locale-Aware Product Links

Product cards now link internally to locale-aware store routes instead of only using the raw backend website URL.

That means the customer experience now follows the selected language more naturally.

## Practical Meaning

The store can now behave more like a real website:

- homepage
- catalog page
- product detail page

This is an important step because later Instagram and AI can send users into actual product pages instead of only a generic storefront.

## Verification Result

The new store routes were verified successfully:

- `/az/products` returned `200`
- `/en/products/bibs-glass-baby-bottle-225-ml-blush` returned `200`
- `/ru/products/bibs-silicone-pacifier-ivory-0-6-months` returned `200`

## Short Operation Gist

Store catalog gist:

- store-web now has real product listing and product detail pages
- routes are multilingual
- product cards now link into real localized product pages

## Real Product Filters And Search UI

## What Was Added

The storefront catalog now has a real search and filter UI on top of the live backend product endpoints.

Updated files:

- `store-web/pages/[locale]/products/index.jsx`
- `store-web/lib/i18n.js`
- `store-web/styles/globals.css`

## New Catalog Behavior

The product listing page now supports URL-based filtering and search with real query parameters such as:

- `q`
- `category`
- `productFamily`
- `collection`
- `material`
- `color`
- `inStock`

This means the catalog is now:

- shareable by URL
- reload-safe
- closer to a real production storefront

## Search UI Role

The catalog page now includes:

- a search text field
- category filter
- family filter
- collection filter
- material filter
- color filter
- in-stock-only toggle
- reset action

## Backend Search Connection

When there is a search query, the store now uses:

- `/api/products/search`

When there is no search query, it uses:

- `/api/products`

That means the public store is now using the same smarter backend matching logic that was prepared for the future Instagram AI flow.

## Search Intelligence On The Storefront

The page now also surfaces search intelligence from the backend, including:

- primary match summary
- result count
- search state messaging
- alternative product suggestions when the strongest match is unavailable

This is important because the website experience now starts reflecting the same sales logic we want the Instagram bot to follow:

- exact match if possible
- alternatives if exact item is unavailable

## Verification Result

The updated catalog routes were verified successfully:

- `/az/products` returned `200`
- `/en/products?q=studio&inStock=true` returned `200`
- `/ru/products?category=pacifier&color=ivory` returned `200`

## Short Operation Gist

Catalog filters gist:

- store-web now has a real search and filter UI
- filters are URL-based and multilingual
- the store now exposes primary match and alternatives from backend search logic

## BIBS Homepage Implementation

## What Was Added

The latest BIBS homepage design was converted from static HTML into the real Next.js store structure.

Updated files:

- `store-web/pages/[locale]/index.jsx`
- `store-web/lib/i18n.js`

## Implementation Direction

The homepage is now built as JSX inside the existing multilingual route:

- `/az`
- `/ru`
- `/en`

It is not raw HTML. It uses the project structure, locale dictionaries, and live backend product data.

## Homepage Sections

The converted homepage includes:

- top distributor banner
- centered BIBS Azerbaijan header
- locale switcher
- navigation menu
- static hero image banner with indicators
- category pills linked to product filters
- live New Arrivals grid
- translated story section
- BIBS collection section
- horizontal BIBS product slider
- brand identity image banner
- social image grid
- footer matching the reference direction

## Data Integration

The homepage fetches real product data through the existing store API helper:

- `fetchStoreApi("/api/products?limit=4")` for new arrivals
- `fetchStoreApi("/api/products?productFamily=bibs&limit=8")` for the BIBS slider
- fallback to pacifier products if BIBS family products are not found yet

This keeps the homepage connected to the real backend instead of hardcoded products.

## Multilingual Support

Homepage text was added into the existing `store-web/lib/i18n.js` dictionary under `home`.

The page now reads static labels from:

- `dictionary.home`

## Verification Result

The store production build was verified successfully:

- `npm run build` passed in `store-web`

The local dev server was not running during route checks, so direct browser URL checks could not connect at that moment. The build result confirms the page compiles correctly.

## Short Operation Gist

Homepage implementation gist:

- the provided BIBS homepage design is now converted into real JSX
- it supports `az`, `ru`, and `en`
- it fetches live products from the backend
- the store build passes successfully

## Store Web Route Explanation

## Why There Are Many `index.jsx` Files

The `store-web` app uses Next.js Pages Router.

In this routing system, the folder path decides the website URL.

That is why there can be many files named `index.jsx`. They are different pages because they live in different folders.

## Current Important Store Routes

`store-web/pages/index.jsx`

- Website URL: `/`
- Role: root redirect page
- It sends the visitor to the default language page, usually `/az`

`store-web/pages/[locale]/index.jsx`

- Website URL examples:
- `/az`
- `/ru`
- `/en`
- Role: homepage for each language
- This is the real customer-facing homepage

`store-web/pages/[locale]/products/index.jsx`

- Website URL examples:
- `/az/products`
- `/ru/products`
- `/en/products`
- Role: product catalog/listing page

`store-web/pages/[locale]/products/[slug].jsx`

- Website URL examples:
- `/az/products/bibs-glass-baby-bottle-225-ml-blush`
- `/ru/products/bibs-silicone-pacifier-ivory-0-6-months`
- `/en/products/some-product-slug`
- Role: single product detail page

`store-web/pages/_app.jsx`

- Not a public page URL
- Role: global wrapper for all pages
- It imports global CSS and renders the active page component

## What `[locale]` Means

`[locale]` is a dynamic route segment.

It means the folder accepts different language values:

- `az`
- `ru`
- `en`

So one file can power three URLs:

- `/az`
- `/ru`
- `/en`

This is how the website stays multilingual without duplicating three separate homepage files.

## What `[slug]` Means

`[slug]` is also a dynamic route segment.

It represents the unique product URL name.

Example product:

- product name: `BIBS Glass Baby Bottle 225 ml Blush`
- slug: `bibs-glass-baby-bottle-225-ml-blush`
- URL: `/az/products/bibs-glass-baby-bottle-225-ml-blush`

This lets every product have its own page without manually creating one file per product.

## Simple Mental Model

Think about the store routes like this:

- `/` -> redirect helper
- `/:locale` -> homepage
- `/:locale/products` -> catalog page
- `/:locale/products/:slug` -> product detail page

## Short Operation Gist

Route explanation gist:

- homepage is `store-web/pages/[locale]/index.jsx`
- `[locale]` means language value like `az`, `ru`, or `en`
- `[slug]` means product URL name
- many `index.jsx` files are normal in Next.js because folders define routes

## Documentation Split Strategy

## Problem

One very large markdown file becomes inefficient for AI work because:

- too many unrelated topics live in one place
- retrieval costs more tokens
- updates become noisy
- precise querying becomes harder

## Recommended Strategy

Use one small root index file plus many focused modular files.

The root file should only contain:

- short project summary
- navigation links
- current status
- important active decisions

Everything else should move into smaller topic files.

## Recommended Folder Structure

```text
docs/
├─ README.md
├─ index.md
├─ 01-overview/
│  ├─ product-vision.md
│  ├─ business-flow.md
│  └─ glossary.md
├─ 02-architecture/
│  ├─ system-overview.md
│  ├─ backend-architecture.md
│  ├─ frontend-architecture.md
│  ├─ integrations.md
│  └─ deployment-architecture.md
├─ 03-data/
│  ├─ database-schema.md
│  ├─ product-attributes.md
│  ├─ conversation-model.md
│  └─ api-contracts.md
├─ 04-features/
│  ├─ store-web.md
│  ├─ admin-web.md
│  ├─ instagram-bot.md
│  ├─ telegram-notifications.md
│  └─ multilingual-support.md
├─ 05-roadmap/
│  ├─ implementation-phases.md
│  ├─ backlog.md
│  └─ open-questions.md
├─ 06-decisions/
│  ├─ adr-001-doc-structure.md
│  ├─ adr-002-mongodb-atlas.md
│  ├─ adr-003-telegram-handoff.md
│  └─ adr-004-provider-agnostic-ai.md
└─ 99-archive/
   └─ old-notes.md
```

## File Naming Rules

Use names that are:

- topic-specific
- stable
- lowercase
- hyphen-separated

Good examples:

- `backend-architecture.md`
- `telegram-notifications.md`
- `product-attributes.md`

Avoid vague names like:

- `notes.md`
- `all-info.md`
- `final.md`

## Best Pattern For AI Usage

For low token consumption, each file should follow this pattern:

1. purpose
2. short summary
3. focused content only
4. links to related files

That means each file should answer one narrow question.

Example:

- `docs/04-features/instagram-bot.md`
- contains only bot workflow, webhook flow, AI intent logic, and handoff behavior
- does not repeat database schema or frontend UI details

## Root Index Recommendation

Keep a very short root file like `docs/index.md`:

```md
# Bibs Docs Index

## Overview
- [Product Vision](./01-overview/product-vision.md)
- [Business Flow](./01-overview/business-flow.md)

## Architecture
- [System Overview](./02-architecture/system-overview.md)
- [Backend Architecture](./02-architecture/backend-architecture.md)
- [Frontend Architecture](./02-architecture/frontend-architecture.md)

## Data
- [Database Schema](./03-data/database-schema.md)
- [API Contracts](./03-data/api-contracts.md)

## Features
- [Store Web](./04-features/store-web.md)
- [Admin Web](./04-features/admin-web.md)
- [Instagram Bot](./04-features/instagram-bot.md)
```

This makes AI retrieval much cheaper because the entry file stays tiny.

## Example Split Of One Large File

If the current 6000-line file contains:

- project vision
- architecture
- db schema
- routes
- telegram
- AI notes
- roadmap

Split it like this:

```text
project-master.md
-> docs/index.md
-> docs/01-overview/product-vision.md
-> docs/02-architecture/system-overview.md
-> docs/02-architecture/backend-architecture.md
-> docs/03-data/database-schema.md
-> docs/03-data/api-contracts.md
-> docs/04-features/instagram-bot.md
-> docs/04-features/telegram-notifications.md
-> docs/05-roadmap/implementation-phases.md
-> docs/06-decisions/adr-*.md
```

## Scalability Recommendation

As the project grows, use:

- `overview/` for concepts
- `architecture/` for system design
- `data/` for schemas and contracts
- `features/` for product modules
- `decisions/` for ADR-style decisions
- `archive/` for outdated material

This scales much better than one master document.

## Short Operation Gist

Markdown split gist:

- keep one tiny index
- move each topic into a focused file
- use stable topic-based names
- store decisions separately as ADR files
- archive outdated notes instead of keeping everything active
