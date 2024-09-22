import FormInput from "components/UI/Forms/FormInput";
import FormSelect from "components/UI/Forms/FormSelect";
import React from "react";

export default function OrderFilter() {
  return (
    <div className="flex gap-4 items-end">
      <FormInput label="From Date" type="date" size="small" />
      <FormInput label="To Date" type="date" size="small" />
      <div className="w-[200px]">
        <FormSelect label="Status" options={[]} size="small" />
      </div>
      <div className="flex gap-2 items-center">
        <button className="btn btn-outline btn-sm">Reset</button>
        <button className="btn btn-success btn-sm">Filter</button>
      </div>
    </div>
  );
}
