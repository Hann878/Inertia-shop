import OrderStatusBadge from "components/UI/Badge/OrderStatusBadge";
import DataLabel from "components/UI/DataLabel";
import React from "react";

export default function OrderInfo() {
  return (
    <div className="space-y-2">
      <DataLabel label="Order Code" value="3243241" />
      <DataLabel label="Order Date" value="3243241" />
      <DataLabel label="Status" value={<OrderStatusBadge status={1} />} />
      <DataLabel label="Paid At" value="3243241" />
    </div>
  );
}
