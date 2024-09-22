import React from "react";
import CartItem from "../Cart/CartItem";

export default function OrderedItems() {
  return (
    <div className="space-y-3">
      <CartItem showTopQty />
      <CartItem showTopQty />
      <CartItem showTopQty />
    </div>
  );
}
