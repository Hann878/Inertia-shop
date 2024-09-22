import OrderDetail from "components/Features/Orders/OrderDetail";
import PlainLayout from "components/Layouts/PlainLayout";
import Success from "components/UI/Alert/Success";
import React from "react";
import { Link } from "react-router-dom";

export default function PaymentSuccess() {
  return (
    <PlainLayout>
      <div className="space-y-6 py-20">
        <Success title="Payment Successful" subtitle="" />
        <OrderDetail />
        <div className="flex items-center justify-center gap-4">
          <Link to="/shop" className="btn btn-outline btn-primary">
            Go To Shop Page
          </Link>
        </div>
      </div>
    </PlainLayout>
  );
}
