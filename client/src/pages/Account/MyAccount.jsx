import AccountLayout from "components/Layouts/AccountLayout";
import FormInput from "components/UI/Forms/FormInput";
import React from "react";

export default function MyAccount() {
  return (
    <AccountLayout>
      <div className="space-y-6">
        <p className="text-3xl font-medium">Billing Information</p>
        <div className="space-y-2">
          <FormInput label="Billing Name" />
          <FormInput label="Billing Email" />
          <FormInput label="Billing Phone" />
          <div className="text-right">
            <button className="btn btn-primary">Save</button>
          </div>
        </div>
      </div>
      <div className="space-y-6">
        <p className="text-3xl font-medium">Account Information</p>
        <div className="space-y-2">
          <FormInput label="Name" />
          <FormInput label="Email" />
          <FormInput label="Password" />
          <FormInput label="Confirmation Password" />
          <div className="text-right">
            <button className="btn btn-primary">Save</button>
          </div>
        </div>
      </div>
    </AccountLayout>
  );
}
