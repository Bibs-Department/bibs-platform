import { fetchAdminApi } from "../../lib/api";

export async function loginAdmin(credentials) {
  return fetchAdminApi("/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(credentials)
  });
}

export async function getAdminSession(options = {}) {
  return fetchAdminApi("/api/auth/me", options);
}

export async function logoutAdmin() {
  return fetchAdminApi("/api/auth/logout", {
    method: "POST"
  });
}
