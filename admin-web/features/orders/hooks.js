import { useCallback, useState } from "react";

import { listOrders } from "./api";

export function useOrders() {
  const [orders, setOrders] = useState([]);
  const [status, setStatus] = useState("idle");

  const loadOrders = useCallback(async (options = {}) => {
    setStatus("loading");
    const response = await listOrders(options);
    setOrders(response.items || []);
    setStatus("success");
    return response;
  }, []);

  return {
    loadOrders,
    orders,
    status
  };
}
