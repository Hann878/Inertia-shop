import PageTitle from "@/Components/atoms/PageTitle";
import DataTable from "@/Components/molecules/DataTable";
import MediaLibrary from "@/Components/molecules/MediaLibrary";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { router, useForm } from "@inertiajs/react";

export default function Index({ media }) {
    const { data: mediaData, ...pagination } = media;

    const handleDelete = (id) => {
        const confirmed = confirm("Are you sure ?");
        if (!confirmed) return;

        router.delete(route("dashboard.media.destroy", id));
    };

    const handleAddNewMedia = () => {
        document.getElementById("media-library-opener").click();
    };

    const { data, setData } = useForm({
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOwRConBYl2t6L8QMOAQqa5FDmPB_bg7EnGA&s",
    });

    const handleConfirmMedia = (selectedImage) => {
        setData("image", selectedImage?.url);
    };

    return (
        <DashboardLayout>
            <PageTitle
                title="Media"
                links={[
                    { title: "Media", active: false, url: "/dashboard/media" },
                ]}
                btnLink="#"
                btnTitle={"Add New Media"}
                btnHandler={handleAddNewMedia}
            />

            <DataTable
                dataSource={mediaData}
                columns={[
                    {
                        title: "No",
                        dataIndex: "no",
                        render: (_, index) => pagination.from + index,
                    },
                    {
                        title: "Image",
                        dataIndex: "url",
                        render: (value) => {
                            return (
                                <img
                                    src={value}
                                    className="w-20 h-20 object-cover object-center"
                                />
                            );
                        },
                    },
                    { title: "Filename", dataIndex: "filename" },
                    { title: "Type", dataIndex: "type" },
                    {
                        title: "Action",
                        dataIndex: "id",
                        render: (value) => {
                            return (
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => handleDelete(value)}
                                        className="btn btn-sm btn-error"
                                    >
                                        Delete
                                    </button>
                                </div>
                            );
                        },
                    },
                ]}
                pagination={pagination}
            />
            <MediaLibrary onConfirm={handleConfirmMedia} />
        </DashboardLayout>
    );
}
