import React, { useEffect, useState } from "react";
import { getCategories } from "services/product.services";

export default function useCategories() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const response = await getCategories();
      setData(response.data);
      setLoading(false);
    };

    fetchData();
  }, []);

  return {
    data,
    loading,
  };
}
