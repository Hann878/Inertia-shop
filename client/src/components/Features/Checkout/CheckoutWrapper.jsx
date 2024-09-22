import React from "react";
import OrderedItems from "./OrderedItems";
import DataLabel from "components/UI/DataLabel";

export default function CheckoutWrapper({ children }) {
  return (
    <div className="custom-container py-12 ">
      <h1 className="text-3xl mb-12">Checkout</h1>
      <div className="grid grid-cols-[60%_1fr] gap-12">
        <div className="space-y-8">
          {children}
          <button className="btn btn-primary btn-block">Continue</button>
        </div>
        <div className="sticky top-0">
          <div className="space-y-8">
            <OrderedItems />
            <div className="space-y-4">
              <DataLabel label="Subtotal" value="IDR 200.000" />
              <DataLabel label="Shipping" value="IDR 20.000" />
              <DataLabel label="Tax (11%)" value="IDR 2.000" />
              <DataLabel
                label="Total"
                value="IDR 220.000"
                labelClassName="text-xl"
                valueClassName="text-xl font-semibold"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
