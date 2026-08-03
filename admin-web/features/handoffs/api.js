import { fetchAdminApi } from "../../lib/api";

export async function listHandoffs(options = {}) {
  return fetchAdminApi("/api/handoffs", options);
}

export async function createHandoff(payload, options = {}) {
  return fetchAdminApi("/api/handoffs", {
    ...options,
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    body: JSON.stringify(payload)
  });
}

export async function updateHandoff(id, payload, options = {}) {
  return fetchAdminApi(`/api/handoffs/${id}`, {
    ...options,
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    body: JSON.stringify(payload)
  });
}
