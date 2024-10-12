import OrderDetail from "components/Features/Orders/OrderDetail";
import PlainLayout from "components/Layouts/PlainLayout";
import Success from "components/UI/Alert/Success";
import { useOrder } from "hooks/repositories/useOrders";
import React, { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";

export default function PaymentSuccess() {
  const [searchParams] = useSearchParams();
  const { data: orderData, loading } = useOrder(searchParams.get("order_id"));

  useEffect(() => {
    if (!orderData && !loading) {
      window.location.href = "/my-account";
    }
  }, [orderData, loading]);

  return (
    <PlainLayout>
      <div className="space-y-6 py-20">
        <Success title="Payment Successful" subtitle="" />
        <OrderDetail orderData={orderData} />
        <div className="flex items-center justify-center gap-4">
          <Link to="/shop" className="btn btn-outline btn-primary">
            Go To Shop Page
          </Link>
        </div>
      </div>
    </PlainLayout>
  );
}
