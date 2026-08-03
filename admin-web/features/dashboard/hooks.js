import { useCallback, useState } from "react";

import { getDashboardSummary } from "./api";

export function useDashboardSummary() {
  const [summary, setSummary] = useState(null);
  const [status, setStatus] = useState("idle");

  const loadSummary = useCallback(async (options = {}) => {
    setStatus("loading");
    const response = await getDashboardSummary(options);
    setSummary(response);
    setStatus("success");
    return response;
  }, []);

  return {
    loadSummary,
    status,
    summary
  };
}
