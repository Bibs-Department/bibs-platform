import { useCallback, useState } from "react";

import { loginAdmin, logoutAdmin } from "./api";

export function useAdminLogin() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  const login = useCallback(async (credentials) => {
    setStatus("submitting");
    setError(null);

    try {
      const response = await loginAdmin(credentials);
      setStatus("success");
      return response;
    } catch (loginError) {
      setStatus("error");
      setError(loginError);
      throw loginError;
    }
  }, []);

  return {
    error,
    login,
    status
  };
}

export function useAdminLogout() {
  return useCallback(() => logoutAdmin(), []);
}
