import React, { useEffect, useState } from "react";
import { getProducts } from "services/product.services";

export default function useProducts() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const response = await getProducts();
      setData(response.data);
      setLoading(false);
    };

    fetchData();
  }, []);

  return {
    data,
    loading,
    setData,
  };
}
