import FormInput from "@/Components/atoms/FormInput";
import PageSection from "@/Components/atoms/PageSection";
import PageTitle from "@/Components/atoms/PageTitle";
import MediaLibrary from "@/Components/molecules/MediaLibrary";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { openMediaLibraryModal } from "@/utils";
import { useForm } from "@inertiajs/react";
import { useEffect } from "react";
import { MdOutlineFileUpload } from "react-icons/md";
import slugify from "slugify";

export default function Manage({ category }) {
    const isEditing = category ? true : false;
    const title = isEditing ? "Edit Category" : "Create Category";

    const { data, setData, post, processing, errors, put } = useForm({
        title: category?.title ?? "",
        slug: category?.slug ?? "",
        media_url:
            category?.media_url ??
            "https://t4.ftcdn.net/jpg/05/17/53/57/360_F_517535712_q7f9QC9X6TQxWi6xYZZbMmw5cnLMr279.jpg",
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        if (isEditing) {
            put(route("dashboard.categories.update", category.id));
        } else {
            post(route("dashboard.categories.store"));
        }
    };

    const handleSelectImage = (selectedImage) => {
        setData("media_url", selectedImage?.url);
    };

    const handleUploadMedia = () => {
        openMediaLibraryModal();
    };

    useEffect(() => {
        if (data?.title) {
            setData("slug", slugify(data?.title, { lower: true }));
        }
    }, [data?.title]);

    return (
        <DashboardLayout>
            <PageTitle
                title={title}
                links={[
                    {
                        title: "Categories",
                        active: false,
                        url: "/dashboard/categories",
                    },
                    { title: title, active: true },
                ]}
            />
            <PageSection title={`Form ${title}`}>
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
                    <div className="my-4">
                        <div className="w-[220px] h-[150px] mb-2 overflow-hidden rounded-xl">
                            <img src={data?.media_url} alt="" />
                        </div>
                        <button
                            onClick={handleUploadMedia}
                            type="button"
                            className="btn btn-primary btn-outline"
                        >
                            <MdOutlineFileUpload className="w-5 h-5" />
                            Upload Media
                        </button>
                    </div>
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
            <MediaLibrary onConfirm={handleSelectImage} />
        </DashboardLayout>
    );
}
