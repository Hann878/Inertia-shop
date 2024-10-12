import React from "react";

export default function OrderShipping({ orderData }) {
  return (
    <div className="space-y-2">
      <p className="text-xl font-medium">Shipping Information</p>
      <table>
        <tr>
          <td className="pr-6 py-1">Name</td>
          <td>{orderData?.shipping_address_detail?.shipping_name}</td>
        </tr>
        <tr>
          <td className="pr-6 py-1">Email</td>
          <td>{orderData?.shipping_address_detail?.shipping_email}</td>
        </tr>
        <tr>
          <td className="pr-6 py-1">Phone</td>
          <td>{orderData?.shipping_address_detail?.shipping_phone}</td>
        </tr>
        <tr>
          <td className="pr-6 py-1 align-top">Address</td>
          <td>
            {orderData?.shipping_address_detail?.shipping_address}
            <br />
            Kecamatan{" "}
            {orderData?.shipping_address_detail?.shipping_subdistrict_name}
            <br />
            {orderData?.shipping_address_detail?.shipping_city_name} -{" "}
            {orderData?.shipping_address_detail?.shipping_province_name}
          </td>
        </tr>
      </table>
    </div>
  );
}
