import Header from "components/UI/Header";
import React from "react";

export default function PlainLayout({ children }) {
  return (
    <>
      <Header showNavAction={false} showNavMenu={false} />
      <div className="min-h-screen flex items-center justify-center">
        {children}
      </div>
    </>
  );
}
