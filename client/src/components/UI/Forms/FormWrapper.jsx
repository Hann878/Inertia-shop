import React from "react";

export default function FormWrapper({ children, label, error, id }) {
  return (
    <div className="space-y-2">
      <label htmlFor={id}>{label}</label>
      {children}

      {error && <small className="text-red-500">{error}</small>}
    </div>
  );
}
