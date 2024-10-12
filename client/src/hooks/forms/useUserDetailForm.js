import { useFormik } from "formik";
import React from "react";
import { updateUserDetail } from "services/account.services";
import { toast } from "sonner";
import * as Yup from "yup";

export default function useUserDetailForm(user) {
  const formik = useFormik({
    initialValues: {
      billing_name: user?.detail?.billing_name ?? "",
      billing_email: user?.detail?.billing_email ?? "",
      billing_phone: user?.detail?.billing_phone ?? "",
      name: user?.name ?? "",
      password: "",
      password_confirmation: "",
    },
    enableReinitialize: true,
    onSubmit: async (values) => {
      try {
        await updateUserDetail(values);

        toast.success("User detail updated successfully");
      } catch (error) {
        console.log(error);
      }
    },
    validationSchema: Yup.object({
      billing_name: Yup.string().max(100),
      billing_email: Yup.string().email(),
      billing_phone: Yup.string()
        .required()
        .matches(/^[0-9]+$/, "Phone number must be a number"),
    }),
  });

  return formik;
}
