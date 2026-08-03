import { fetchAdminApi } from "../../lib/api";

export async function listProducts(options = {}) {
  return fetchAdminApi("/api/products", options);
}

export async function getProduct(slug, options = {}) {
  return fetchAdminApi(`/api/products/${slug}`, options);
}

export async function createProduct(payload, options = {}) {
  return fetchAdminApi("/api/products", {
    ...options,
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    body: JSON.stringify(payload)
  });
}

export async function updateProduct(id, payload, options = {}) {
  return fetchAdminApi(`/api/products/${id}`, {
    ...options,
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    body: JSON.stringify(payload)
  });
}
