import AccountLayout from "components/Layouts/AccountLayout";
import FormInput from "components/UI/Forms/FormInput";
import FormSelect from "components/UI/Forms/FormSelect";
import React from "react";

export default function ManageAddress() {
  return (
    <AccountLayout>
      <div className="space-y-6">
        <p className="text-3xl font-medium">Add New Address</p>
        <div className="space-y-2">
          <FormInput label="Title" />
          <FormInput label="Shipping Name" />
          <FormInput label="Shipping Email" />
          <FormInput label="Shipping Phone" />
          <FormInput label="Shipping Address" />
          <FormSelect label="Shipping Province" options={[]} />
          <FormSelect label="Shipping City" options={[]} />
          <FormInput label="Shipping Subdistrict" />
          <button className="btn btn-primary btn-block">Save</button>
        </div>
      </div>
    </AccountLayout>
  );
}
