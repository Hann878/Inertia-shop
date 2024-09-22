import React from "react";
import CheckoutWrapper from "./CheckoutWrapper";
import BillingForm from "./BillingForm";
import ShippingForm from "./ShippingForm";

export default function CheckoutNonAddress() {
  return (
    <CheckoutWrapper>
      <BillingForm />
      <ShippingForm />
    </CheckoutWrapper>
  );
}
