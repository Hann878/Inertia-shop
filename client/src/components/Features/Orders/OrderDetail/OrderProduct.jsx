import ProductItem from "components/UI/Cards/ProductItem";
import React from "react";

export default function OrderProduct({ orderData }) {
  return (
    <div className="space-y-2">
      <p className="text-xl font-medium">Product Information</p>
      <div className="space-y-2">
        {orderData?.order_items?.map((orderItem) => {
          return <ProductItem key={orderItem?.id} productItem={orderItem} />;
        })}
      </div>
    </div>
  );
}
