import FormInput from "components/UI/Forms/FormInput";
import FormSelect from "components/UI/Forms/FormSelect";
import React, { useEffect } from "react";

export default function ShippingForm({ userAddressForm }) {
  const {
    values,
    errors,
    touched,
    provinces,
    cities,
    setFieldValue,
    handleChange,
    handleBlur,
  } = userAddressForm;

  useEffect(() => {
    if (values?.shipping_name) {
      setFieldValue("title", `${values?.shipping_name}'s Address`);
    }
  }, [values?.shipping_name]);

  return (
    <div className="space-y-6">
      <p className="text-xl">Shipping Information</p>
      <div className="space-y-2">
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
      </div>
    </div>
  );
}
