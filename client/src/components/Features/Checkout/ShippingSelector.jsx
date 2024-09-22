import ShippingAddressCard from "components/UI/Cards/ShippingAddressCard";
import React from "react";

export default function ShippingSelector() {
  return (
    <div className="space-y-6">
      <p className="text-xl">Shipping Information</p>
      <div className="space-y-4">
        <ShippingAddressCard hasActionBtn={false} />
        <ShippingAddressCard hasActionBtn={false} />
        <ShippingAddressCard hasActionBtn={false} />
      </div>
    </div>
  );
}
