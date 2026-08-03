import { fetchAdminApi } from "../../lib/api";

export async function listOrders(options = {}) {
  return fetchAdminApi("/api/orders", options);
}

export async function getOrder(id, options = {}) {
  return fetchAdminApi(`/api/orders/${id}`, options);
}

export async function updateOrderStatus(id, status, options = {}) {
  return fetchAdminApi(`/api/orders/${id}/status`, {
    ...options,
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    body: JSON.stringify({ status })
  });
}
