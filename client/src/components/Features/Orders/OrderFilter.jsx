import FormInput from "components/UI/Forms/FormInput";
import FormSelect from "components/UI/Forms/FormSelect";
import { ORDER_STATUS_OPTIONS } from "constants";
import { useFormik } from "formik";
import React from "react";

export default function OrderFilter({
  refetch,
  searchParams: { from_date, to_date, status },
  setSearchParams,
}) {
  const formik = useFormik({
    initialValues: {
      from_date: from_date,
      to_date: to_date,
      status: status,
    },
    onSubmit: async (values) => {
      let newValues = Object.keys(values).reduce((acc, key) => {
        if (values[key]) {
          acc[key] = values[key];
        }
        return acc;
      }, {});

      setSearchParams(newValues);
      refetch(newValues);
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} className="flex gap-4 items-end">
      <FormInput
        label="From Date"
        type="date"
        size="small"
        name="from_date"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={formik.values.from_date}
      />
      <FormInput
        label="To Date"
        type="date"
        size="small"
        name="to_date"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={formik.values.to_date}
      />
      <div className="w-[200px]">
        <FormSelect
          label="Status"
          options={ORDER_STATUS_OPTIONS}
          size="small"
          name="status"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.status}
        />
      </div>
      <div className="flex gap-2 items-center">
        <button
          onClick={() => {
            formik.resetForm();
            setSearchParams({});
            refetch({});
          }}
          type="button"
          className="btn btn-outline btn-sm"
        >
          Reset
        </button>
        <button type="submit" className="btn btn-success btn-sm">
          Filter
        </button>
      </div>
    </form>
  );
}
