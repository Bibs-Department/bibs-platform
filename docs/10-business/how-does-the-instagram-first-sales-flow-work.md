# instagram-first-sales-flow

## MVP logic

1. customer writes in Instagram DM
2. webhook sends message to backend or AI flow
3. AI checks real product data
4. bot replies in text
5. bot sends matching website product link
6. if customer sends screenshot, AI tries image-based matching
7. if confidence is low, case goes to human
8. delivery is handled manually through Yango

## delivery flow

1. bot collects order details
2. bot saves or summarizes order
3. father is notified
4. father creates Yango delivery manually
