import DataLabel from "components/UI/DataLabel";
import React from "react";

export default function OrderTotal() {
  return (
    <div className="space-y-2">
      <DataLabel
        label="Subtotal"
        value="3243241"
        labelClassName="!text-black"
      />
      <DataLabel
        label="Shipping Cost: Jalur Nugraha Ekakurir (JNE) - CTC (2-3 Days)"
        value="3243241"
        labelClassName="!text-black"
      />
      <DataLabel
        label="Tax (11%)"
        value="34123213"
        labelClassName="!text-black"
      />
      <hr />
      <DataLabel
        label="Grand Total"
        value="3243241"
        labelClassName="!text-black text-xl"
        valueClassName="font-semibold text-xl text-green-800"
      />
    </div>
  );
}
