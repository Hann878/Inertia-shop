import ProductItem from "components/UI/Cards/ProductItem";
import React from "react";

export default function OrderProduct() {
  return (
    <div className="space-y-2">
      <p className="text-xl font-medium">Product Information</p>
      <div className="space-y-2">
        <ProductItem />
        <ProductItem />
        <ProductItem />
      </div>
    </div>
  );
}
