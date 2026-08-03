import { useCallback, useState } from "react";

import { listConversations } from "./api";

export function useConversations() {
  const [conversations, setConversations] = useState([]);
  const [status, setStatus] = useState("idle");

  const loadConversations = useCallback(async (options = {}) => {
    setStatus("loading");
    const response = await listConversations(options);
    setConversations(response.items || []);
    setStatus("success");
    return response;
  }, []);

  return {
    conversations,
    loadConversations,
    status
  };
}
