import DataLabel from "components/UI/DataLabel";
import React from "react";
import { formatThousand } from "utils";

export default function OrderTotal({ orderData }) {
  return (
    <div className="space-y-2">
      <DataLabel
        label="Subtotal"
        value={`IDR ${formatThousand(orderData?.subtotal)}`}
        labelClassName="!text-black"
      />
      <DataLabel
        label={`Shipping Cost: ${orderData?.shipping_detail?.name} (${orderData?.shipping_detail?.code}) - ${orderData?.shipping_detail?.service_name} (${orderData?.shipping_detail?.etd} Days)`}
        value={`IDR ${formatThousand(orderData?.shipping_cost)}`}
        labelClassName="!text-black"
      />
      <DataLabel
        label="Tax (11%)"
        value={`IDR ${formatThousand(orderData?.tax)}`}
        labelClassName="!text-black"
      />
      <hr />
      <DataLabel
        label="Grand Total"
        value={`IDR ${formatThousand(orderData?.grand_total)}`}
        labelClassName="!text-black text-xl"
        valueClassName="font-semibold text-xl text-green-800"
      />
    </div>
  );
}
