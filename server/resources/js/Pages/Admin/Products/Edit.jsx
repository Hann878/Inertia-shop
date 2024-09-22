import FormCheck from "@/Components/atoms/FormCheck";
import FormInput from "@/Components/atoms/FormInput";
import FormRichEditor from "@/Components/atoms/FormRichEditor";
import PageSection from "@/Components/atoms/PageSection";
import PageTitle from "@/Components/atoms/PageTitle";
import MediaLibrary from "@/Components/molecules/MediaLibrary";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { openMediaLibraryModal } from "@/utils";
import { useForm } from "@inertiajs/react";
import React from "react";
import { HiXCircle } from "react-icons/hi2";

const ProductImageItem = ({ image, onDelete }) => {
    return (
        <div className="relative">
            <div className="w-[200px]">
                <img
                    className="w-[200px] h-[150px] object-cover object-center rounded-xl"
                    src={image}
                    alt=""
                />
                <button
                    type="button"
                    onClick={onDelete}
                    className="absolute top-[-10px] right-[-10px] text-2xl text-red-500 active:scale-[1.2]"
                >
                    <HiXCircle />
                </button>
            </div>
        </div>
    );
};

export default function Edit({ product, categories }) {
    const { data, setData, errors, processing, put } = useForm({
        title: product?.title ?? "",
        slug: product?.slug ?? "",
        excerpt: product?.excerpt ?? "",
        description: product?.description ?? "",
        price: product?.price ?? 0,
        sale_price: product?.sale_price ?? 0,
        stock: product?.stock ?? 0,
        weight: product?.weight ?? 0,
        product_images: product?.product_images ?? [],
        categories: product?.categoryIds ?? [],
    });

    console.log(product);

    const handleSubmit = (e) => {
        e.preventDefault();

        put(route("dashboard.products.update", product?.id));
    };

    const handleSelectMedia = (selectedMedias) => {
        const productImages = [...data.product_images];
        const selectedMediaUrls = selectedMedias.map((media) => media.url);
        setData("product_images", [...productImages, ...selectedMediaUrls]);
    };

    const handleAddProductImage = () => {
        openMediaLibraryModal();
    };

    const handleDeleteImage = (index) => {
        const productImages = [...data.product_images];
        productImages.splice(index, 1);
        setData("product_images", productImages);
    };

    return (
        <DashboardLayout>
            <PageTitle
                title="Edit Product"
                links={[
                    {
                        title: "Products",
                        active: false,
                        url: "/dashboard/products",
                    },
                    { title: "Edit Product", active: true },
                ]}
            />
            <form onSubmit={handleSubmit} className="space-y-4">
                <PageSection title={`Basic Information`}>
                    <FormInput
                        label="Title"
                        value={data?.title}
                        error={errors.title}
                        onChange={(e) => setData("title", e.target.value)}
                        onBlur={(e) => setData("title", e.target.value)}
                    />
                    <FormInput
                        label="Slug"
                        value={data?.slug}
                        error={errors.slug}
                        onChange={(e) => setData("slug", e.target.value)}
                        onBlur={(e) => setData("slug", e.target.value)}
                    />
                    <FormInput
                        label="Excerpt"
                        value={data?.excerpt}
                        error={errors.excerpt}
                        onChange={(e) => setData("excerpt", e.target.value)}
                        onBlur={(e) => setData("excerpt", e.target.value)}
                    />
                    <FormRichEditor
                        label="Description"
                        value={data?.description}
                        error={errors.description}
                        onChange={(value) => setData("description", value)}
                        onBlur={(value) => setData("description", value)}
                    />
                    <FormCheck
                        label="Categories"
                        value={data?.categories}
                        error={errors.categories}
                        onChange={(e) => {
                            console.log(e.target.value);
                            if (e.target.checked) {
                                setData("categories", [
                                    ...data.categories,
                                    parseInt(e.target.value),
                                ]);
                            } else {
                                setData(
                                    "categories",
                                    data.categories?.filter(
                                        (category) =>
                                            category !==
                                            parseInt(e.target.value)
                                    )
                                );
                            }
                        }}
                        options={categories.map((category) => ({
                            label: category.title,
                            value: category.id,
                        }))}
                    />
                </PageSection>
                <PageSection title={`Price`}>
                    <FormInput
                        label="Real Price"
                        value={data?.price}
                        error={errors.price}
                        onChange={(e) => setData("price", e.target.value)}
                        onBlur={(e) => setData("price", e.target.value)}
                    />
                    <FormInput
                        label="Sale Price"
                        value={data?.sale_price}
                        error={errors.sale_price}
                        onChange={(e) => setData("sale_price", e.target.value)}
                        onBlur={(e) => setData("sale_price", e.target.value)}
                    />
                </PageSection>
                <PageSection title={`Inventory & Shipping`}>
                    <div className="grid grid-cols-2 gap-4">
                        <FormInput
                            label="Stock"
                            value={data?.stock}
                            error={errors.stock}
                            onChange={(e) => setData("stock", e.target.value)}
                            onBlur={(e) => setData("stock", e.target.value)}
                        />
                        <FormInput
                            label="Weight"
                            value={data?.weight}
                            error={errors.weight}
                            onChange={(e) => setData("weight", e.target.value)}
                            onBlur={(e) => setData("weight", e.target.value)}
                        />
                    </div>
                </PageSection>
                <PageSection
                    title={`Product Images`}
                    header={
                        <>
                            <button
                                type="button"
                                className="btn btn-sm btn-outline"
                                onClick={handleAddProductImage}
                            >
                                Add Product Image
                            </button>
                        </>
                    }
                >
                    <div className="flex flex-wrap gap-4">
                        {data?.product_images?.map((productImage, index) => {
                            return (
                                <ProductImageItem
                                    image={productImage}
                                    key={index}
                                    onDelete={() => handleDeleteImage(index)}
                                />
                            );
                        })}
                    </div>
                    {data?.product_images?.length === 0 && (
                        <p className="text-center py-5">No Image added...</p>
                    )}
                </PageSection>
                <div className="mt-3 text-right">
                    <button className="btn btn-success" disabled={processing}>
                        {processing ? "Saving..." : "Save"}
                    </button>
                </div>
            </form>
            <MediaLibrary onConfirm={handleSelectMedia} multiple={true} />
        </DashboardLayout>
    );
}
