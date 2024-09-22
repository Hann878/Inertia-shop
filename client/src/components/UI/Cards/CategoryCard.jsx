import React from "react";

export default function CategoryCard({ category, onClick, isActive }) {
  return (
    <div
      onClick={onClick}
      className={[
        "text-center space-y-2 transition-all cursor-pointer",
        isActive ? "opacity-100" : "opacity-60 hover:opacity-100",
      ].join(" ")}
    >
      <div>
        <img
          className="w-[186px] h-[118px] mx-auto object-cover object-center rounded-xl"
          src={category?.media_url}
          alt=""
        />
      </div>
      <p className="xl:text-lg">{category?.title}</p>
    </div>
  );
}
