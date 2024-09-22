import React, { useEffect, useState } from "react";
import { getProductBySlug } from "services/product.services";

export default function useProduct(slug) {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async (slug) => {
      const response = await getProductBySlug(slug);
      setData(response.data);
      setLoading(false);
    };

    if (slug) fetchData(slug);
  }, [slug]);

  return {
    data,
    loading,
    setData,
  };
}
