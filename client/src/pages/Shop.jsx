import ProductCards from "components/Features/Products/ProductCards";
import BaseLayout from "components/Layouts/BaseLayout";
import CategoryCard from "components/UI/Cards/CategoryCard";
import useCategories from "hooks/repositories/useCategories";
import useProducts from "hooks/repositories/useProducts";
import React, { useEffect, useState } from "react";

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState("all");
  const { data: categoryData, loading: categoryLoading } = useCategories();
  const { data: productData, loading: productLoading } = useProducts();
  const [products, setProducts] = useState([]);

  const handleClickCategory = (selectedSlugCategory) => {
    setActiveCategory(selectedSlugCategory);
    const foundCategory = categoryData?.find(
      (category) => category?.slug == selectedSlugCategory
    );
    if (selectedSlugCategory == "all") {
      setProducts(productData?.data);
    } else {
      setProducts(foundCategory?.products);
    }
  };

  useEffect(() => {
    if (productData) {
      setProducts(productData?.data);
    }
  }, [productData]);

  return (
    <BaseLayout>
      <div className="custom-container py-12 space-y-12">
        <h1 className="xl:text-2xl">Shop</h1>
        <div className="flex justify-start items-center gap-4">
          <CategoryCard
            category={{
              title: "All",
              slug: "all",
              media_url: "/assets/images/banner-1.png",
            }}
            isActive={activeCategory === "all"}
            onClick={() => handleClickCategory("all")}
          />
          {categoryData?.map((category) => {
            return (
              <CategoryCard
                key={category?.id}
                category={category}
                isActive={activeCategory === category?.slug}
                onClick={() => handleClickCategory(category?.slug)}
              />
            );
          })}
        </div>
        {productLoading ? (
          <div className="text-center py-5">
            <span className="loading loading-spinner loading-lg"></span>
          </div>
        ) : (
          <ProductCards products={products} />
        )}
      </div>
    </BaseLayout>
  );
}
