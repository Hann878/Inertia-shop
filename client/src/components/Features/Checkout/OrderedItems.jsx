import React from "react";
import CartItem from "../Cart/CartItem";

export default function OrderedItems({ cartItems }) {
  return (
    <div className="space-y-3">
      {cartItems?.map((cartItem) => {
        return <CartItem key={cartItem?.id} cartItem={cartItem} showTopQty />;
      })}
    </div>
  );
}
