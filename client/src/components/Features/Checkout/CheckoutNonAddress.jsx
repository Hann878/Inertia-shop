import React from "react";
import CheckoutWrapper from "./CheckoutWrapper";
import BillingForm from "./BillingForm";
import ShippingForm from "./ShippingForm";
import useUserAddressForm from "hooks/forms/useUserAddressForm";
import useUserDetailForm from "hooks/forms/useUserDetailForm";

export default function CheckoutNonAddress({ user, refetchUserAddresses }) {
  const userDetailForm = useUserDetailForm(user);
  const userAddressForm = useUserAddressForm(() => {
    refetchUserAddresses();
  });

  return (
    <CheckoutWrapper>
      <BillingForm userDetailForm={userDetailForm} />
      <form onSubmit={userAddressForm.handleSubmit} className="space-y-8">
        <ShippingForm userAddressForm={userAddressForm} />
        <button className="btn btn-primary btn-block">Continue</button>
      </form>
    </CheckoutWrapper>
  );
}
