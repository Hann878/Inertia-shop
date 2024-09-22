import React from "react";

export default function ProductItem() {
  return (
    <div>
      <div className="flex items-start gap-4">
        <div className="w-[100px] relative">
          <img
            src="/assets/images/product-1.png"
            className="w-[80px] h-[80px] rounded-xl object-cover object-center"
            alt=""
          />
        </div>
        <div className="w-full flex flex-col gap-6">
          <div className="flex justify-between w-full">
            <div className="space-y-3">
              <p className="text-base">Zip-Up Blouson</p>
              <p className="text-sm text-secondary">IDR 200.000 | 1x</p>
            </div>
            <p>IDR 200.000</p>
          </div>
        </div>
      </div>
    </div>
  );
}
