import { useCallback, useState, useEffect } from "react";
import { getOrder, getOrders } from "services/order.services";

export const useOrder = (orderCode) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async (orderCode) => {
      try {
        const response = await getOrder(orderCode);
        setData(response.data);
        setLoading(false);
      } catch (error) {
        setLoading(false);
      }
    };

    if (orderCode) fetchData(orderCode);

    return () => {
      setData(null);
      setLoading(false);
    };
  }, [orderCode]);

  return {
    data,
    loading,
  };
};

export default function useOrders(params) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadMoreLoading, setLoadMoreLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [isLastPage, setIsLastPage] = useState(false);

  const fetchData = useCallback(
    async (params) => {
      const response = await getOrders(params);
      setData(response.data.data);
      setPage(response.data.current_page);
      setIsLastPage(false);
      setLoading(false);
    },
    [params]
  );

  useEffect(() => {
    fetchData(params);
  }, []);

  const refetch = (params) => {
    setLoading(true);
    fetchData(params);
  };

  const loadMore = async () => {
    if (isLastPage) return;

    const response = await getOrders({ ...params, page: page + 1 });
    setData([...data, ...response.data.data]);
    setPage(response.data.current_page);
    setIsLastPage(response.data.last_page == response.data.current_page);
    setLoadMoreLoading(false);
  };

  return {
    data,
    loading,
    loadMoreLoading,
    isLastPage,
    setData,
    loadMore,
    refetch,
  };
}
