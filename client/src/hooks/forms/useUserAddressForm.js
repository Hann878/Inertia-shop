import { useFormik } from "formik";
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  createUserAddress,
  updateUserAddress,
} from "services/account.services";
import { getCities, getProvinces } from "services/rajaongkir.services";
import { toast } from "sonner";
import * as Yup from "yup";

export default function useUserAddressForm(
  finishCallback,
  userAddress = null,
  redirectTo = null
) {
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      title: userAddress?.title ?? "",
      shipping_name: userAddress?.shipping_name ?? "",
      shipping_email: userAddress?.shipping_email ?? "",
      shipping_phone: userAddress?.shipping_phone ?? "",
      shipping_address: userAddress?.shipping_address ?? "",
      shipping_province_id: userAddress?.shipping_province_id ?? "",
      shipping_city_id: userAddress?.shipping_city_id ?? "",
      shipping_subdistrict_name: userAddress?.shipping_subdistrict_name ?? "",
    },
    enableReinitialize: true,
    onSubmit: async (values) => {
      try {
        if (userAddress) {
          console.log(userAddress);
          await updateUserAddress(userAddress?.id, values);
          toast.success("Address updated successfully");
        } else {
          await createUserAddress(values);
          toast.success("Address added successfully");
          if (redirectTo) {
            navigate(redirectTo);
          }
          finishCallback();
        }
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
      title: Yup.string().required(),
      shipping_name: Yup.string().required(),
      shipping_email: Yup.string().required().email(),
      shipping_phone: Yup.string()
        .required()
        .matches(/^[0-9]+$/, "Phone number must be a number"),
      shipping_address: Yup.string().required(),
      shipping_province_id: Yup.string().required(),
      shipping_city_id: Yup.string().required(),
      shipping_subdistrict_name: Yup.string().required(),
    }),
  });

  const [provinces, setProvinces] = useState([]);
  const [cities, setCities] = useState([]);

  const {
    values: { shipping_province_id },
  } = formik;

  useEffect(() => {
    const fetchProvinces = async () => {
      const response = await getProvinces();
      setProvinces(response?.data);

      formik?.setFieldValue(
        "shipping_province_id",
        userAddress?.shipping_province_id ?? response?.data[0]?.id
      );
    };
    fetchProvinces();
  }, [userAddress]);

  useEffect(() => {
    const fetchCitites = async (provinceId) => {
      const response = await getCities(provinceId);
      setCities(response?.data);
      formik?.setFieldValue(
        "shipping_city_id",
        userAddress?.shipping_city_id ?? response?.data[0]?.id
      );
    };
    if (shipping_province_id) fetchCitites(shipping_province_id);
  }, [shipping_province_id, userAddress]);

  const provinceOptions = useMemo(() => {
    return provinces?.map((province) => ({
      label: province?.province,
      value: province?.id,
    }));
  }, [provinces]);

  const cityOptions = useMemo(() => {
    return cities?.map((city) => ({
      label: city?.type + " " + city?.city_name,
      value: city?.id,
    }));
  }, [cities]);

  return {
    ...formik,
    provinces: provinceOptions,
    cities: cityOptions,
  };
}
