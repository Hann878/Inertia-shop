import React from "react";

export default function AuthWrapper({ title, children }) {
  return (
    <div className="grid grid-cols-2 gap-12 items-center">
      <div>
        <img
          src="/assets/images/auth-img.png"
          className="w-[600px] h-[600px] object-cover object-center"
          alt=""
        />
      </div>
      <div>
        <h1 className="text-2xl mb-6">{title}</h1>
        <div className="space-y-4">{children}</div>
      </div>
    </div>
  );
}
