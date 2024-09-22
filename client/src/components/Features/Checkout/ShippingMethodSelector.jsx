import React from "react";

const ShippingMethodItem = () => {
  return (
    <div className="flex gap-3">
      <input type="radio" name="radio-1" className="radio" />
      <div>
        <img src="/assets/images/jne.png" alt="" />
      </div>
      <div className="space-y-2">
        <p>JNE Express - REG (Additional Zone)</p>
        <p>IDR 20.000</p>
        <small className="text-secondary">4 sampai 5 hari kerja</small>
        <p className="text-secondary">
          Dikirim dari JAKARTA BARAT to Lowokwaru - Kota Malang
        </p>
      </div>
    </div>
  );
};

export default function ShippingMethodSelector() {
  return (
    <div className="space-y-6">
      <p className="text-xl">Shipping Methods</p>
      <div className="space-y-4">
        <ShippingMethodItem />
        <ShippingMethodItem />
        <ShippingMethodItem />
      </div>
    </div>
  );
}
