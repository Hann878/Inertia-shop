import { IconArrowRight } from "@tabler/icons-react";
import OrderStatusBadge from "components/UI/Badge/OrderStatusBadge";
import ProductItem from "components/UI/Cards/ProductItem";
import React from "react";
import { Link } from "react-router-dom";

export default function OrderItem({ order }) {
  return (
    <div className="space-y-3 border-b pb-4">
      <div className="flex items-center gap-3">
        <p>{order?.order_date}</p>
        <OrderStatusBadge status={order?.status} />
        <p>{order?.order_code}81975</p>
      </div>
      <div className="space-y-3">
        {order?.order_items?.map((orderItem) => {
          return <ProductItem key={orderItem?.id} productItem={orderItem} />;
        })}
      </div>
      <div className="text-right">
        <Link
          to={`/my-account/orders/${order?.order_code}`}
          className="btn btn-outline btn-primary text-lg"
        >
          Transaction Detail
          <IconArrowRight stroke={1} />
        </Link>
      </div>
    </div>
  );
}
