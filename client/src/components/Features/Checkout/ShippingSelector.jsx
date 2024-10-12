import ShippingAddressCard from "components/UI/Cards/ShippingAddressCard";
import useCheckoutStore from "hooks/stores/useCheckoutStore";
import React from "react";

export default function ShippingSelector({ userAddresses }) {
  const { setShippingUserAddress, selectedUserAddress } = useCheckoutStore();

  const handleSelectAddress = (e) => {
    console.log(e.target.value);
    const foundUserAddress = userAddresses?.find(
      (userAddress) => userAddress?.id == e.target.value
    );
    setShippingUserAddress(foundUserAddress);
  };

  console.log(selectedUserAddress);

  return (
    <div className="space-y-6">
      <p className="text-xl">Shipping Information</p>
      <div className="space-y-4">
        {userAddresses?.map((userAddress) => {
          return (
            <ShippingAddressCard
              key={userAddress?.id}
              userAddress={userAddress}
              hasActionBtn={false}
              selectedUserAddress={selectedUserAddress}
              handleSelectAddress={handleSelectAddress}
            />
          );
        })}
      </div>
    </div>
  );
}
