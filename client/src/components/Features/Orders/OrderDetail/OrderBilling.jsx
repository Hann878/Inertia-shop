import React from "react";

export default function OrderBilling() {
  return (
    <div className="space-y-2">
      <p className="text-xl font-medium">Billing Information</p>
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
          <td className="pr-6 py-1">Notes</td>
          <td>John Doe</td>
        </tr>
      </table>
    </div>
  );
}
