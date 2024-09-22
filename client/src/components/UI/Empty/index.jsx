import React from "react";

export default function Empty({ title }) {
  return (
    <div className="text-center">
      <div>
        <img src="/assets/images/box.png" className="mx-auto" alt="" />
      </div>
      <p>{title}</p>
    </div>
  );
}
