import CheckoutAddress from "components/Features/Checkout/CheckoutAddress";
import CheckoutNonAddress from "components/Features/Checkout/CheckoutNonAddress";
import BaseLayout from "components/Layouts/BaseLayout";
import useUserAddresses from "hooks/repositories/useUserAddresses";
import useAuthStore from "hooks/stores/useAuthStore";
import React from "react";

export default function Checkout() {
  const { user } = useAuthStore();

  const { data: userAddresses, refetch: refetchUserAddresses } =
    useUserAddresses();

  return (
    <BaseLayout>
      {userAddresses?.length > 0 ? (
        <CheckoutAddress user={user} userAddresses={userAddresses} />
      ) : (
        <CheckoutNonAddress
          user={user}
          refetchUserAddresses={refetchUserAddresses}
        />
      )}
    </BaseLayout>
  );
}
