import React from "react";
import OrderInfo from "./OrderInfo";
import OrderBilling from "./OrderBilling";
import OrderShipping from "./OrderShipping";
import OrderProduct from "./OrderProduct";
import OrderTotal from "./OrderTotal";

export default function OrderDetail() {
  return (
    <div className="space-y-6">
      <p className="text-3xl font-medium">Transaction Details</p>
      <OrderInfo />
      <hr />
      <div className="grid grid-cols-2">
        <OrderBilling />
        <OrderShipping />
      </div>
      <OrderProduct />
      <OrderTotal />
    </div>
  );
}
