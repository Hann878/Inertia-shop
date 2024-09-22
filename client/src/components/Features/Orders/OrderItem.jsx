import { IconArrowRight } from "@tabler/icons-react";
import OrderStatusBadge from "components/UI/Badge/OrderStatusBadge";
import ProductItem from "components/UI/Cards/ProductItem";
import React from "react";
import { Link } from "react-router-dom";

export default function OrderItem() {
  return (
    <div className="space-y-3 border-b pb-4">
      <div className="flex items-center gap-3">
        <p>15 December 2024</p>
        <OrderStatusBadge status={1} />
        <p>INV/20221215/MPL/2902281975</p>
      </div>
      <div className="space-y-3">
        <ProductItem />
        <ProductItem />
        <ProductItem />
      </div>
      <div className="text-right">
        <Link
          to="/my-account/orders/ORD-123123"
          className="btn btn-outline btn-primary text-lg"
        >
          Transaction Detail
          <IconArrowRight stroke={1} />
        </Link>
      </div>
    </div>
  );
}
