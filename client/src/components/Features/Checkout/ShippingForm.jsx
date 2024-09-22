import FormInput from "components/UI/Forms/FormInput";
import FormSelect from "components/UI/Forms/FormSelect";
import React from "react";

export default function ShippingForm() {
  return (
    <div className="space-y-6">
      <p className="text-xl">Shipping Information</p>
      <div className="space-y-2">
        <FormInput label="Shipping Name" />
        <FormInput label="Shipping Email" />
        <FormInput label="Shipping Phone" />
        <FormInput label="Shipping Address" />
        <FormSelect label="Shipping Province" options={[]} />
        <FormSelect label="Shipping City" options={[]} />
        <FormInput label="Shipping Subdistrict" />
      </div>
    </div>
  );
}
