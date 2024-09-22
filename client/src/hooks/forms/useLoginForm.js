import { useFormik } from "formik";
import useAuthStore from "hooks/stores/useAuthStore";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import * as Yup from "yup";

export default function useLoginForm() {
  const navigate = useNavigate();
  const { handleLogin } = useAuthStore();
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    onSubmit: async (values) => {
      try {
        await handleLogin(values);
        toast.success("Login Successful");
        navigate("/my-account");
      } catch (error) {
        console.log(error);
        toast.error(error?.response?.data?.message ?? "Internal Server Error");
      }
    },
    validationSchema: Yup.object({
      email: Yup.string().email().required(),
      password: Yup.string().required().min(8),
    }),
  });

  return formik;
}
