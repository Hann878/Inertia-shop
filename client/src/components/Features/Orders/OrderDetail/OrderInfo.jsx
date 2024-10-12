import OrderStatusBadge from "components/UI/Badge/OrderStatusBadge";
import DataLabel from "components/UI/DataLabel";
import React from "react";
import { parseUnixToDate } from "utils";

export default function OrderInfo({ orderData }) {
  return (
    <div className="space-y-2">
      <DataLabel label="Order Code" value={orderData?.order_code} />
      <DataLabel label="Order Date" value={orderData?.order_date} />
      <DataLabel
        label="Status"
        value={<OrderStatusBadge status={parseInt(orderData?.status ?? 1)} />}
      />
      {orderData?.invoice?.status == "2" && (
        <DataLabel
          label="Paid At"
          value={parseUnixToDate(orderData?.invoice?.paid_at)}
        />
      )}
    </div>
  );
}
