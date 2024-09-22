import AuthWrapper from "components/Features/Auth/AuthWrapper";
import PlainLayout from "components/Layouts/PlainLayout";
import FormInput from "components/UI/Forms/FormInput";
import useLoginForm from "hooks/forms/useLoginForm";
import React from "react";
import { Link } from "react-router-dom";

export default function Login() {
  const {
    handleSubmit,
    handleChange,
    handleBlur,
    values,
    errors,
    touched,
    isSubmitting,
  } = useLoginForm();

  console.log(errors);
  console.log(touched);

  return (
    <PlainLayout>
      <AuthWrapper title="Login">
        <form onSubmit={handleSubmit} className="space-y-3">
          <FormInput
            label="Email"
            name="email"
            value={values.email}
            error={errors.email && touched.email ? errors.email : ""}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <FormInput
            label="Password"
            type="password"
            name="password"
            value={values.password}
            error={errors.password && touched.password ? errors.password : ""}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <button disabled={isSubmitting} className="btn btn-block btn-primary">
            {isSubmitting ? "Signing in..." : "Sign In to My Account"}
          </button>
        </form>
        <p className="text-center">
          Doesn’t Have an Account Yet?&nbsp;
          <Link to="/auth/register" className="font-bold">
            Register
          </Link>
        </p>
      </AuthWrapper>
    </PlainLayout>
  );
}
