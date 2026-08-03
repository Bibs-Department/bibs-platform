import { fetchAdminApi } from "../../lib/api";

export async function listConversations(options = {}) {
  return fetchAdminApi("/api/conversations", options);
}

export async function getConversation(id, options = {}) {
  return fetchAdminApi(`/api/conversations/${id}`, options);
}

export async function sendConversationReply(id, text, options = {}) {
  return fetchAdminApi(`/api/conversations/${id}/reply`, {
    ...options,
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    body: JSON.stringify({ text })
  });
}
