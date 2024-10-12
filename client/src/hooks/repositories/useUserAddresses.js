import { useCallback, useState, useEffect } from "react";
import { getUserAddress, getUserAddresses } from "services/account.services";

export const useUserAddress = (id) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async (id) => {
      const response = await getUserAddress(id);
      setData(response.data);
      setLoading(false);
    };

    if (id) fetchData(id);
  }, [id]);

  return {
    data,
    loading,
  };
};

export default function useUserAddresses() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    const response = await getUserAddresses();
    setData(response.data);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchData();
  }, []);

  const refetch = () => fetchData();

  return {
    data,
    loading,
    setData,
    refetch,
  };
}
