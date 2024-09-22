import AuthWrapper from "components/Features/Auth/AuthWrapper";
import PlainLayout from "components/Layouts/PlainLayout";
import FormInput from "components/UI/Forms/FormInput";
import useRegisterForm from "hooks/forms/useRegisterForm";
import React from "react";
import { Link } from "react-router-dom";

export default function Register() {
  const {
    handleChange,
    handleBlur,
    handleSubmit,
    errors,
    values,
    touched,
    isSubmitting,
  } = useRegisterForm();
  return (
    <PlainLayout>
      <AuthWrapper title="Register">
        <form onSubmit={handleSubmit} action="" className="space-y-3">
          <FormInput
            label="Name"
            name="name"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.name && touched.name ? errors.name : ""}
          />
          <FormInput
            label="Email"
            name="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.email && touched.email ? errors.email : ""}
          />
          <FormInput
            label="Password"
            name="password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.password && touched.password ? errors.password : ""}
          />
          <FormInput
            label="Confirmation Password"
            name="password_confirmation"
            value={values.password_confirmation}
            onChange={handleChange}
            onBlur={handleBlur}
            error={
              errors.password_confirmation && touched.password_confirmation
                ? errors.password_confirmation
                : ""
            }
          />
          <button disabled={isSubmitting} className="btn btn-block btn-primary">
            {isSubmitting ? "Signing up" : "Sign Up to My Account"}
          </button>
        </form>
        <p className="text-center">
          Have an Account ?&nbsp;
          <Link to="/auth/login" className="font-bold">
            Login
          </Link>
        </p>
      </AuthWrapper>
    </PlainLayout>
  );
}
