import OrderDetail from "components/Features/Orders/OrderDetail";
import PlainLayout from "components/Layouts/PlainLayout";
import Success from "components/UI/Alert/Success";
import { useOrder } from "hooks/repositories/useOrders";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function CheckoutSuccess() {
  const { order_code } = useParams();
  const { data: orderData, loading } = useOrder(order_code);
  const [counter, setCounter] = useState(3);

  useEffect(() => {
    if (!orderData && !loading) {
      window.location.href = "/my-account";
    }
  }, [orderData, loading]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCounter((prevCounter) => {
        if (prevCounter === 1) {
          if (orderData) window.location.href = orderData?.invoice?.payment_url;
          return 1;
        }
        return prevCounter - 1;
      });
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [counter]);

  return (
    <PlainLayout>
      <div className="space-y-6 py-20">
        <Success
          title="Successfully Place an Order"
          subtitle={`You will be redirected to Payment page in ${counter}s`}
        />
        <OrderDetail orderData={orderData} />
        <div className="flex items-center justify-center gap-4">
          <a href="#" className="btn btn-primary">
            Pay Now
          </a>
          <Link to="/shop" className="btn btn-outline btn-primary">
            Go To Shop Page
          </Link>
        </div>
      </div>
    </PlainLayout>
  );
}
