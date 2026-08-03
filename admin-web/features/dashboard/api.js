import { listConversations } from "../conversations/api";
import { listHandoffs } from "../handoffs/api";
import { listOrders } from "../orders/api";
import { listProducts } from "../products/api";

export function buildDashboardSummary({ products, orders, conversations, handoffs }) {
  return {
    products: {
      total: products.pagination?.total || 0
    },
    orders: {
      total: orders.pagination?.total || 0,
      newOrders: (orders.items || []).filter((item) => item.status === "new").length
    },
    conversations: {
      total: conversations.pagination?.total || 0,
      waitingHuman: (conversations.items || []).filter((item) => item.status === "waiting_human").length,
      buyIntent: (conversations.items || []).filter(
        (item) => item.buyIntentStatus && item.buyIntentStatus !== "none"
      ).length,
      fatherNotified: (conversations.items || []).filter(
        (item) => item.buyIntentStatus === "father_notified"
      ).length
    },
    handoffs: {
      total: handoffs.pagination?.total || 0,
      open: (handoffs.items || []).filter((item) => item.status === "open").length
    }
  };
}

export async function getDashboardSummary(options = {}) {
  const [products, orders, conversations, handoffs] = await Promise.all([
    listProducts(options),
    listOrders(options),
    listConversations(options),
    listHandoffs(options)
  ]);

  return buildDashboardSummary({
    conversations,
    handoffs,
    orders,
    products
  });
}

export function getEmptyDashboardSummary() {
  return {
    products: { total: 0 },
    orders: { total: 0, newOrders: 0 },
    conversations: { total: 0, waitingHuman: 0, buyIntent: 0, fatherNotified: 0 },
    handoffs: { total: 0, open: 0 }
  };
}
