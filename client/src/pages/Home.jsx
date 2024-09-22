import HomeCategories from "components/Features/Homepage/HomeCategories";
import HomeImageItem from "components/Features/Homepage/HomeImageItem";
import HomeSlogan from "components/Features/Homepage/HomeSlogan";
import ProductCards from "components/Features/Products/ProductCards";
import BaseLayout from "components/Layouts/BaseLayout";
import useProducts from "hooks/repositories/useProducts";

export default function Home() {
  const { data: productData, loading: productLoading } = useProducts();
  return (
    <BaseLayout>
      <HomeImageItem
        text="PLAIN BASIC"
        image="/assets/images/banner-1.png"
        textClassName="text-5xl lg:text-8xl 2xl:text-[10rem]"
        imageClassName="h-[300px] lg:h-[500px] xl:h-[700px] 2xl:h-[800px]"
      />
      <HomeCategories />
      <section className="custom-container xl:py-12 ">
        <h1 className="text-xl xl:text-3xl text-center mb-6">
          Discover Products
        </h1>
        {productLoading ? (
          <div className="text-center py-5">
            <span className="loading loading-spinner loading-lg"></span>
          </div>
        ) : (
          <ProductCards products={productData?.data} />
        )}
      </section>
      <HomeSlogan />
    </BaseLayout>
  );
}
