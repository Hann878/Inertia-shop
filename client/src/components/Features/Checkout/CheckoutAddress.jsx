import React, { useState } from "react";
import CheckoutWrapper from "./CheckoutWrapper";
import BillingForm from "./BillingForm";
import ShippingSelector from "./ShippingSelector";
import ShippingMethodSelector from "./ShippingMethodSelector";
import useUserDetailForm from "hooks/forms/useUserDetailForm";
import useCheckoutStore from "hooks/stores/useCheckoutStore";

export default function CheckoutAddress({ user, userAddresses }) {
  const userDetailForm = useUserDetailForm(user);
  const [loading, setLoading] = useState(false);
  const { handleCheckout, selectedShippingMethod, selectedUserAddress } =
    useCheckoutStore();

  return (
    <CheckoutWrapper>
      <BillingForm userDetailForm={userDetailForm} hasAddress={true} />
      <ShippingSelector userAddresses={userAddresses} />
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
      <button
        className="btn btn-primary btn-block"
        disabled={!selectedShippingMethod || !selectedUserAddress || loading}
        onClick={async () => {
          setLoading(true);
          await handleCheckout();
          setLoading(false);
        }}
      >
        {loading ? "Processing..." : "Continue to Payment"}
      </button>
    </CheckoutWrapper>
  );
}
