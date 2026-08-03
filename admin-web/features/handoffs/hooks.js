import { useCallback, useState } from "react";

import { listHandoffs } from "./api";

export function useHandoffs() {
  const [handoffs, setHandoffs] = useState([]);
  const [status, setStatus] = useState("idle");

  const loadHandoffs = useCallback(async (options = {}) => {
    setStatus("loading");
    const response = await listHandoffs(options);
    setHandoffs(response.items || []);
    setStatus("success");
    return response;
  }, []);

  return {
    handoffs,
    loadHandoffs,
    status
  };
}
