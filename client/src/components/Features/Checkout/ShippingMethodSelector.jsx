import useCheckoutStore from "hooks/stores/useCheckoutStore";
import React from "react";
import { formatThousand } from "utils";

const ShippingMethodItem = ({
  shippingMethod,
  destination,
  handleSelectShippingMethod,
}) => {
  return (
    <label htmlFor={shippingMethod?.name} className="flex gap-3">
      <input
        onChange={handleSelectShippingMethod}
        type="radio"
        id={shippingMethod?.name}
        name="shipping-method"
        value={shippingMethod?.name}
        className="radio"
      />
      <div>
        <img src="/assets/images/jne.png" alt="" />
      </div>
      <div className="space-y-2">
        <p>
          {shippingMethod?.service_name} - {shippingMethod?.name}
        </p>
        <p>IDR {formatThousand(shippingMethod?.cost)}</p>
        <small className="text-secondary">
          {shippingMethod?.etd} hari kerja
        </small>
        <p className="text-secondary">
          Dikirim dari JAKARTA SELATAN to {destination}
        </p>
      </div>
    </label>
  );
};

export default function ShippingMethodSelector() {
  const {
    shippingMethodLoading,
    shippingMethods,
    selectedUserAddress,
    setShippingMethod,
  } = useCheckoutStore();

  const handleSelectShippingMethod = (e) => {
    console.log(e.target.value);
    const foundShippingMethod = shippingMethods?.find(
      (shippingMethod) => shippingMethod?.name == e.target.value
    );
    setShippingMethod(foundShippingMethod);
  };
  return (
    <div className="space-y-6">
      <p className="text-xl">Shipping Methods</p>
      <div className="space-y-4">
        {shippingMethods.length === 0 && !shippingMethodLoading && (
          <p className="text-center">Please select address first...</p>
        )}
        {shippingMethodLoading && (
          <div className="text-center py-5">
            <span className="loading loading-spinner loading-lg"></span>
          </div>
        )}
        {!shippingMethodLoading &&
          shippingMethods?.map((shippingMethod) => {
            return (
              <ShippingMethodItem
                shippingMethod={shippingMethod}
                destination={selectedUserAddress?.shipping_city_name}
                handleSelectShippingMethod={handleSelectShippingMethod}
              />
            );
          })}
      </div>
    </div>
  );
}
