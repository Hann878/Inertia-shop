import { IconPlus } from "@tabler/icons-react";
import AccountLayout from "components/Layouts/AccountLayout";
import ShippingAddressCard from "components/UI/Cards/ShippingAddressCard";
import React from "react";
import { Link } from "react-router-dom";

export default function MyAddresses() {
  return (
    <AccountLayout>
      <div className="space-y-6">
        <p className="text-3xl font-medium">Delivery Addresses</p>
        <div className="space-y-4">
          <ShippingAddressCard hasActionBtn={true} />
          <ShippingAddressCard hasActionBtn={true} />
          <ShippingAddressCard hasActionBtn={true} />
        </div>
        <div className="text-center">
          <Link
            to="/my-account/addresses/create"
            className="text-center space-y-2"
          >
            <span className="w-[30px] h-[30px] rounded-full bg-black text-white flex items-center justify-center mx-auto">
              <IconPlus />
            </span>
            Add New Address
          </Link>
        </div>
      </div>
    </AccountLayout>
  );
}
