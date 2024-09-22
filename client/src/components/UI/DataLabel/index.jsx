import React from "react";

export default function DataLabel({
  label,
  value,
  className,
  labelClassName,
  valueClassName,
}) {
  return (
    <div className={`flex items-center justify-between ${className}`}>
      <p className={`text-secondary ${labelClassName}`}>{label}</p>
      <p className={`text-black ${valueClassName}`}>{value}</p>
    </div>
  );
}
