import OrderDetail from "components/Features/Orders/OrderDetail";
import AccountLayout from "components/Layouts/AccountLayout";
import { useOrder } from "hooks/repositories/useOrders";
import React, { useEffect } from "react";
import { useParams } from "react-router-dom";

export default function MyOrderDetail() {
  const { order_code } = useParams();
  const { data: orderData, loading } = useOrder(order_code);

  useEffect(() => {
    if (!orderData && !loading) {
      window.location.href = "/my-account";
    }
  }, [orderData, loading]);
  return (
    <AccountLayout>
      <OrderDetail orderData={orderData} />
    </AccountLayout>
  );
}
