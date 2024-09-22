import { IconEdit } from "@tabler/icons-react";
import DataLabel from "components/UI/DataLabel";
import FormInput from "components/UI/Forms/FormInput";
import React, { useState } from "react";

export default function BillingForm({ hasAddress = false }) {
  const [isEditing, setIsEditing] = useState(false);

  const handleEdit = () => {
    if (isEditing) {
      // save data via api
      // set isEditing to false
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  };
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="text-xl">Billing Information</p>
        {hasAddress && (
          <button onClick={handleEdit}>
            {isEditing ? "Save" : <IconEdit stroke={1} />}
          </button>
        )}
      </div>
      {isEditing ? (
        <div className="space-y-2">
          <FormInput label="Billing Name" />
          <FormInput label="Billing Email" />
          <FormInput label="Billing Phone" />
        </div>
      ) : (
        <div className="space-y-3">
          <DataLabel
            labelClassName="!text-black"
            label="Billing Name"
            className="grid grid-cols-2"
            value="John Doe"
          />
          <DataLabel
            labelClassName="!text-black"
            label="Billing Email"
            className="grid grid-cols-2"
            value="john@gmail.com"
          />
          <DataLabel
            labelClassName="!text-black"
            label="Billing Phone"
            className="grid grid-cols-2"
            value="088160631323"
          />
        </div>
      )}
    </div>
  );
}
