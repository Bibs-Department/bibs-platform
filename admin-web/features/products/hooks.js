import { useCallback, useState } from "react";

import { listProducts } from "./api";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("idle");

  const loadProducts = useCallback(async (options = {}) => {
    setStatus("loading");
    const response = await listProducts(options);
    setProducts(response.items || []);
    setStatus("success");
    return response;
  }, []);

  return {
    loadProducts,
    products,
    status
  };
}
