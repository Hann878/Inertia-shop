import React from "react";

export default function OrderShipping() {
  return (
    <div className="space-y-2">
      <p className="text-xl font-medium">Shipping Information</p>
      <table>
        <tr>
          <td className="pr-6 py-1">Name</td>
          <td>John Doe</td>
        </tr>
        <tr>
          <td className="pr-6 py-1">Email</td>
          <td>John Doe</td>
        </tr>
        <tr>
          <td className="pr-6 py-1">Phone</td>
          <td>John Doe</td>
        </tr>
        <tr>
          <td className="pr-6 py-1">Address</td>
          <td>John Doe</td>
        </tr>
      </table>
    </div>
  );
}
