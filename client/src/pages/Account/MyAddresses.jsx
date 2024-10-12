import { IconPlus } from "@tabler/icons-react";
import AccountLayout from "components/Layouts/AccountLayout";
import ShippingAddressCard from "components/UI/Cards/ShippingAddressCard";
import Empty from "components/UI/Empty";
import useUserAddresses from "hooks/repositories/useUserAddresses";
import React from "react";
import { Link } from "react-router-dom";
import { deleteUserAddress } from "services/account.services";
import { toast } from "sonner";

export default function MyAddresses() {
  const { data: userAddresses, loading, refetch } = useUserAddresses();

  const handleAddressDelete = async (id) => {
    if (!window.confirm("Are you sure ?")) return;

    await deleteUserAddress(id);
    await refetch();

    toast.success("Address deleted successfully");
  };

  return (
    <AccountLayout>
      <div className="space-y-6">
        <p className="text-3xl font-medium">Delivery Addresses</p>
        <div className="space-y-4">
          {userAddresses?.length === 0 && !loading && (
            <Empty title="No Addresses added..." />
          )}
          {userAddresses?.map((userAddress) => {
            return (
              <ShippingAddressCard
                key={userAddress.id}
                userAddress={userAddress}
                handleDelete={handleAddressDelete}
                hasActionBtn={true}
              />
            );
          })}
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
