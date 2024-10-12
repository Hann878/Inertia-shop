import { IconEdit } from "@tabler/icons-react";
import DataLabel from "components/UI/DataLabel";
import FormInput from "components/UI/Forms/FormInput";
import React, { useState } from "react";

export default function BillingForm({ userDetailForm }) {
  const [isEditing, setIsEditing] = useState(false);
  const { values, handleChange, handleBlur, errors, touched, submitForm } =
    userDetailForm;

  const handleEdit = () => {
    if (isEditing) {
      // save data via api
      // set isEditing to false
      submitForm();
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="text-xl">Billing Information</p>
        <button onClick={handleEdit}>
          {isEditing ? "Save" : <IconEdit stroke={1} />}
        </button>
      </div>
      {isEditing ? (
        <div className="space-y-2">
          <FormInput
            label="Billing Name"
            name="billing_name"
            value={values?.billing_name}
            error={
              errors?.billing_name && touched?.billing_name
                ? errors?.billing_name
                : ""
            }
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <FormInput
            label="Billing Email"
            name="billing_email"
            value={values?.billing_email}
            error={
              errors?.billing_email && touched?.billing_email
                ? errors?.billing_email
                : ""
            }
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <FormInput
            label="Billing Phone"
            name="billing_phone"
            value={values?.billing_phone}
            error={
              errors?.billing_phone && touched?.billing_phone
                ? errors?.billing_phone
                : ""
            }
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </div>
      ) : (
        <div className="space-y-3">
          <DataLabel
            labelClassName="!text-black"
            label="Billing Name"
            className="grid grid-cols-2"
            value={values?.billing_name}
          />
          <DataLabel
            labelClassName="!text-black"
            label="Billing Email"
            className="grid grid-cols-2"
            value={values?.billing_email}
          />
          <DataLabel
            labelClassName="!text-black"
            label="Billing Phone"
            className="grid grid-cols-2"
            value={values?.billing_phone}
          />
        </div>
      )}
    </div>
  );
}
