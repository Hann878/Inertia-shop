import CheckoutAddress from "components/Features/Checkout/CheckoutAddress";
import CheckoutNonAddress from "components/Features/Checkout/CheckoutNonAddress";
import BaseLayout from "components/Layouts/BaseLayout";
import React from "react";

export default function Checkout() {
  return (
    <BaseLayout>
      {/* <CheckoutNonAddress /> */}
      <CheckoutAddress />
    </BaseLayout>
  );
}
