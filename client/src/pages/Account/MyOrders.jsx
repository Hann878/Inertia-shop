import OrderFilter from "components/Features/Orders/OrderFilter";
import OrderItem from "components/Features/Orders/OrderItem";
import AccountLayout from "components/Layouts/AccountLayout";
import React from "react";

export default function MyOrders() {
  return (
    <AccountLayout>
      <div className="space-y-6">
        <h1 className="text-2xl">My Orders</h1>
        <div>
          <OrderFilter />
        </div>
        <div>
          <OrderItem />
          <OrderItem />
          <OrderItem />
        </div>
      </div>
    </AccountLayout>
  );
}
