import React from "react";
import { useSearchParams } from "react-router-dom";

export default function useOrderFilter() {
  const [searchParams, setSearchParams] = useSearchParams();

  const queryParams = {
    from_date: searchParams.get("from_date"),
    to_date: searchParams.get("to_date"),
    status: searchParams.get("status"),
  };

  return {
    ...queryParams,
    setOrderSearchParams: setSearchParams,
  };
}
