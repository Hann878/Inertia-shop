import { useFormik } from "formik";
import useAuthStore from "hooks/stores/useAuthStore";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import * as Yup from "yup";

export default function useRegisterForm() {
  const navigate = useNavigate();
  const { handleRegister } = useAuthStore();
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      password_confirmation: "",
    },
    onSubmit: async (values) => {
      try {
        await handleRegister(values);
        toast.success("Registration Successful");
        navigate("/my-account");
      } catch (error) {
        if (error && error?.status === 422) {
          // Handle validation errors
          const errors = error?.response?.data?.data;
          Object.keys(errors).forEach((key) => {
            formik.setFieldError(key, errors[key][0]);
          });
        } else {
          toast.error(
            error?.response?.data?.message ?? "Internal Server Error"
          );
        }
      }
    },
    validationSchema: Yup.object({
      name: Yup.string().required(),
      email: Yup.string().email().required(),
      password: Yup.string().required().min(8),
      password_confirmation: Yup.string()
        .required()
        .oneOf([Yup.ref("password"), null], "Passwords must match"),
    }),
  });

  return formik;
}
