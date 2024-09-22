import ProductCard from "components/UI/Cards/ProductCard";
import React from "react";

export default function ProductCards({ products = [] }) {
  return (
    <div>
      {products?.length === 0 && (
        <p className="text-center">No Products added...</p>
      )}
      <div className="xl:grid xl:grid-cols-4 xl:gap-6">
        {products?.length > 0 &&
          products?.map((product) => {
            return <ProductCard key={product?.id} product={product} />;
          })}
      </div>
    </div>
  );
}
