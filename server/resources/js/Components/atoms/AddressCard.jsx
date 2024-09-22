import { Link, router } from "@inertiajs/react";
import React from "react";
import { HiOutlineTrash } from "react-icons/hi2";

export default function AddressCard({ address }) {
    const handleDelete = () => {
        let confirmed = confirm("Are you sure ?");
        if (!confirmed) return;

        router.delete(route("dashboard.user-addresses.destroy", address.id));
    };

    return (
        <div className="user-address-card p-4 border border-gray-100 rounded-xl">
            <div>
                <p className="text-lg font-bold">{address?.title}</p>
                <p>{address?.shipping_address}</p>
                <p>
                    {address?.shipping_city_name} -{" "}
                    {address?.shipping_province_name}
                </p>
                <p>{address?.shipping_phone}</p>
            </div>
            <div className="mt-3 flex items-center justify-end gap-2">
                <Link
                    href={`/dashboard/user-addresses/${address?.id}/edit`}
                    className="btn btn-sm btn-success"
                >
                    Edit
                </Link>
                <button onClick={handleDelete} className="btn btn-sm btn-error">
                    <HiOutlineTrash />
                </button>
            </div>
        </div>
    );
}
