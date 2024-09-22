import PageTitle from "@/Components/atoms/PageTitle";
import DataTable from "@/Components/molecules/DataTable";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { Link, router } from "@inertiajs/react";

export default function Index({ categories }) {
    const { data, ...pagination } = categories;

    const handleSearch = (value) => {
        router.get(
            route("dashboard.categories.index", {
                search: value,
            })
        );
    };

    const handleDelete = (id) => {
        const confirmed = confirm("Are you sure ?");
        if (!confirmed) return;

        router.delete(route("dashboard.categories.destroy", id));
    };

    return (
        <DashboardLayout>
            <PageTitle
                title="Categories"
                links={[
                    {
                        title: "Categories",
                        active: false,
                        url: "/dashboard/categories",
                    },
                ]}
                btnTitle="Add New Category"
                btnLink="/dashboard/categories/create"
            />
            <DataTable
                searchable={true}
                handleSearch={handleSearch}
                dataSource={data}
                columns={[
                    {
                        title: "No",
                        dataIndex: "display_name",
                        render: (_, index) => pagination.from + index,
                    },
                    {
                        title: "Media",
                        dataIndex: "media_url",
                        render: (value) => {
                            return (
                                <img
                                    className="w-[130px] h-[100px] object-cover object-center"
                                    src={value}
                                    alt="media url category"
                                />
                            );
                        },
                    },
                    { title: "Title", dataIndex: "title" },
                    { title: "Slug", dataIndex: "slug" },
                    {
                        title: "Action",
                        dataIndex: "id",
                        render: (value) => {
                            return (
                                <div className="flex items-center gap-2">
                                    <Link
                                        href={route(
                                            "dashboard.categories.edit",
                                            value
                                        )}
                                        className="btn btn-sm btn-success"
                                    >
                                        Edit
                                    </Link>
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
        </DashboardLayout>
    );
}
