import React from "react";

export default function OrderBilling({ orderData }) {
  return (
    <div className="space-y-2">
      <p className="text-xl font-medium">Billing Information</p>
      <table>
        <tr>
          <td className="pr-6 py-1">Name</td>
          <td>{orderData?.user?.detail?.billing_name}</td>
        </tr>
        <tr>
          <td className="pr-6 py-1">Email</td>
          <td>{orderData?.user?.detail?.billing_email}</td>
        </tr>
        <tr>
          <td className="pr-6 py-1">Phone</td>
          <td>{orderData?.user?.detail?.billing_phone}</td>
        </tr>
        <tr>
          <td className="pr-6 py-1">Notes</td>
          <td>{orderData?.notes ?? "-"}</td>
        </tr>
      </table>
    </div>
  );
}
