import React from "react";
import CheckoutWrapper from "./CheckoutWrapper";
import BillingForm from "./BillingForm";
import ShippingSelector from "./ShippingSelector";
import ShippingMethodSelector from "./ShippingMethodSelector";

export default function CheckoutAddress() {
  return (
    <CheckoutWrapper>
      <BillingForm hasAddress={true} />
      <ShippingSelector />
      <ShippingMethodSelector />
      <div className="space-y-6">
        <p className="text-xl">Payment</p>
        <p className="text-secondary">
          Your payment is integrated with Midtrans, you can make payments easily
          and safely via various payment methods available. Midtrans also
          provides a sophisticated security system to protect your transactions.
          Please click “Complete Order” to complete the payment process.
        </p>
      </div>
    </CheckoutWrapper>
  );
}
