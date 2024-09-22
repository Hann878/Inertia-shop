import { ORDER_STATUS_MAPPER } from "constants";
import React from "react";

export default function OrderStatusBadge({ status }) {
  return (
    <div
      className={`p-2 text-sm rounded-lg ${ORDER_STATUS_MAPPER[status].className}`}
    >
      {ORDER_STATUS_MAPPER[status].label}
    </div>
  );
}
