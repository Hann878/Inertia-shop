import { IconEdit, IconX } from "@tabler/icons-react";
import React from "react";

export default function ShippingAddressCard({ hasActionBtn }) {
  return (
    <div className="bg-base-300 rounded-lg p-6">
      <label htmlFor="" className="flex items-start gap-4">
        {hasActionBtn === false && (
          <input type="radio" name="radio-1" className="radio" />
        )}
        <div className="flex items-center justify-between w-full">
          <div className="space-y-2">
            <p>Egi Ghaniyyu</p>
            <p>
              Jl. Golf no. 69, Kec. Lowokwaru, Kota Malang, Jawa Timur,
              Indonesia (65143)
            </p>
            <p>082334638693</p>
          </div>
          {hasActionBtn && (
            <div className="flex items-center gap-2">
              <button className="btn btn-sm btn-ghost">
                <IconEdit stroke={1} />
              </button>
              <button className="btn btn-sm btn-ghost">
                <IconX stroke={1} />
              </button>
            </div>
          )}
        </div>
      </label>
    </div>
  );
}
