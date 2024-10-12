import AccountLayout from "components/Layouts/AccountLayout";
import FormInput from "components/UI/Forms/FormInput";
import FormSelect from "components/UI/Forms/FormSelect";
import useUserAddressForm from "hooks/forms/useUserAddressForm";
import { useUserAddress } from "hooks/repositories/useUserAddresses";
import React from "react";
import { useParams } from "react-router-dom";

export default function ManageAddress() {
  const { id } = useParams();
  const { data: userAddress, loading } = useUserAddress(id);

  const {
    provinces,
    cities,
    values,
    handleChange,
    handleSubmit,
    handleBlur,
    isSubmitting,
    errors,
    touched,
  } = useUserAddressForm(null, userAddress, "/my-account/addresses");

  return (
    <AccountLayout>
      <div className="space-y-6">
        <p className="text-3xl font-medium">Add New Address</p>
        <form onSubmit={handleSubmit} className="space-y-2">
          <FormInput
            label="Title"
            name="title"
            value={values.title}
            error={errors.title && touched.title ? errors.title : ""}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <FormInput
            label="Shipping Name"
            name="shipping_name"
            value={values.shipping_name}
            error={
              errors.shipping_name && touched.shipping_name
                ? errors.shipping_name
                : ""
            }
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <FormInput
            label="Shipping Email"
            name="shipping_email"
            value={values.shipping_email}
            error={
              errors.shipping_email && touched.shipping_email
                ? errors.shipping_email
                : ""
            }
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <FormInput
            label="Shipping Phone"
            name="shipping_phone"
            value={values.shipping_phone}
            error={
              errors.shipping_phone && touched.shipping_phone
                ? errors.shipping_phone
                : ""
            }
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <FormInput
            label="Shipping Address"
            name="shipping_address"
            value={values.shipping_address}
            error={
              errors.shipping_address && touched.shipping_address
                ? errors.shipping_address
                : ""
            }
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <FormSelect
            label="Shipping Province"
            options={provinces}
            name="shipping_province_id"
            value={values.shipping_province_id}
            error={
              errors.shipping_province_id && touched.shipping_province_id
                ? errors.shipping_province_id
                : ""
            }
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <FormSelect
            label="Shipping City"
            options={cities}
            name="shipping_city_id"
            value={values.shipping_city_id}
            error={
              errors.shipping_city_id && touched.shipping_city_id
                ? errors.shipping_city_id
                : ""
            }
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <FormInput
            label="Shipping Subdistrict"
            name="shipping_subdistrict_name"
            value={values.shipping_subdistrict_name}
            error={
              errors.shipping_subdistrict_name &&
              touched.shipping_subdistrict_name
                ? errors.shipping_subdistrict_name
                : ""
            }
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <button className="btn btn-primary btn-block" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : "Save"}
          </button>
        </form>
      </div>
    </AccountLayout>
  );
}
