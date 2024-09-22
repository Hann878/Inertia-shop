import FormInput from "@/Components/atoms/FormInput";
import PageSection from "@/Components/atoms/PageSection";
import PageTitle from "@/Components/atoms/PageTitle";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { useForm } from "@inertiajs/react";
import React, { useEffect } from "react";
import slugify from "slugify";

export default function Create() {
    const { data, setData, errors, processing, post } = useForm({
        title: "",
        slug: "",
    });

    // title Product Test 1
    // slug product-test-1

    useEffect(() => {
        if (data?.title) {
            setData("slug", slugify(data.title, { lower: true }));
        }
    }, [data?.title]);

    const handleSubmit = (e) => {
        e.preventDefault();

        post(route("dashboard.products.store"));
    };

    return (
        <DashboardLayout>
            <PageTitle
                title="Create New Product"
                links={[
                    {
                        title: "Products",
                        active: false,
                        url: "/dashboard/products",
                    },
                    { title: "Create New Product", active: true },
                ]}
            />
            <PageSection title={`Form Create New Product`}>
                <form onSubmit={handleSubmit}>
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
                    <div className="mt-3 text-right">
                        <button
                            className="btn btn-success"
                            disabled={processing}
                        >
                            {processing ? "Saving..." : "Save"}
                        </button>
                    </div>
                </form>
            </PageSection>
        </DashboardLayout>
    );
}
