import React from "react";
import { formatThousand } from "utils";

export default function ProductItem({ productItem }) {
  return (
    <div>
      <div className="flex items-start gap-4">
        <div className="w-[100px] relative">
          <img
            src={productItem?.product_thumbnail}
            className="w-[80px] h-[80px] rounded-xl object-cover object-center"
            alt=""
          />
        </div>
        <div className="w-full flex flex-col gap-6">
          <div className="flex justify-between w-full">
            <div className="space-y-3">
              <p className="text-base">{productItem?.product_title}</p>
              <p className="text-sm text-secondary">
                IDR {formatThousand(productItem?.product_price)} |{" "}
                {productItem?.qty}x
              </p>
            </div>
            <p>IDR {formatThousand(productItem?.subtotal)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
