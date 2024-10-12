import AccountLayout from "components/Layouts/AccountLayout";
import FormInput from "components/UI/Forms/FormInput";
import useUserDetailForm from "hooks/forms/useUserDetailForm";
import useAuthStore from "hooks/stores/useAuthStore";
import React from "react";

export default function MyAccount() {
  const { user } = useAuthStore();

  const { values, handleSubmit, handleBlur, handleChange, errors, touched } =
    useUserDetailForm(user);

  return (
    <AccountLayout>
      <div className="space-y-6">
        <p className="text-3xl font-medium">Billing Information</p>
        <form onSubmit={handleSubmit} className="space-y-2">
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
          <div className="text-right">
            <button className="btn btn-primary">Save</button>
          </div>
        </form>
      </div>
      <div className="space-y-6">
        <p className="text-3xl font-medium">Account Information</p>
        <form onSubmit={handleSubmit} className="space-y-2">
          <FormInput
            label="Name"
            name="name"
            value={values?.name}
            error={errors?.name && touched?.name ? errors?.name : ""}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <FormInput label="Email" value={user?.email} disabled={true} />
          <FormInput
            label="Password"
            name="password"
            value={values?.password}
            error={
              errors?.password && touched?.password ? errors?.password : ""
            }
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <FormInput
            label="Confirmation Password"
            name="password_confirmation"
            value={values?.password_confirmation}
            error={
              errors?.password_confirmation && touched?.password_confirmation
                ? errors?.password_confirmation
                : ""
            }
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <div className="text-right">
            <button className="btn btn-primary">Save</button>
          </div>
        </form>
      </div>
    </AccountLayout>
  );
}
