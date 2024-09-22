import PageTitle from "@/Components/atoms/PageTitle";
import DataTable from "@/Components/molecules/DataTable";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { formatThousand, withCurrency } from "@/utils";
import { Link, router } from "@inertiajs/react";

export default function Index({ products }) {
    const { data, ...pagination } = products;

    const handleSearch = (value) => {
        router.get(
            route("dashboard.products.index", {
                search: value,
            })
        );
    };

    const handleDelete = (id) => {
        const confirmed = confirm("Are you sure ?");
        if (!confirmed) return;

        router.delete(route("dashboard.products.destroy", id));
    };

    return (
        <DashboardLayout>
            <PageTitle
                title="Products"
                links={[
                    {
                        title: "Products",
                        active: false,
                        url: "/dashboard/products",
                    },
                ]}
                btnTitle="Add New Product"
                btnLink="/dashboard/products/create"
            />
            <DataTable
                searchable={true}
                handleSearch={handleSearch}
                dataSource={data}
                columns={[
                    {
                        title: "No",
                        dataIndex: "no",
                        render: (_, index) => pagination.from + index,
                    },
                    {
                        title: "Media",
                        dataIndex: "media_url",
                        render: (_, __, record) => {
                            return (
                                <img
                                    className="w-[130px] h-[100px] object-cover object-center rounded-xl"
                                    src={record?.product_images?.[0]}
                                    alt="media url category"
                                />
                            );
                        },
                    },
                    { title: "Title", dataIndex: "title" },
                    { title: "Slug", dataIndex: "slug" },
                    {
                        title: "Price",
                        dataIndex: "price",
                        render: (_, __, record) => {
                            return (
                                <div>
                                    {record?.sale_price ? (
                                        <span>
                                            <s className="text-red-600 mr-2">
                                                {withCurrency(
                                                    formatThousand(record.price)
                                                )}
                                            </s>
                                            <span>
                                                {withCurrency(
                                                    formatThousand(
                                                        record.sale_price
                                                    )
                                                )}
                                            </span>
                                        </span>
                                    ) : (
                                        <span>
                                            {withCurrency(
                                                formatThousand(record.price)
                                            )}
                                        </span>
                                    )}
                                </div>
                            );
                        },
                    },
                    {
                        title: "Action",
                        dataIndex: "id",
                        render: (value) => {
                            return (
                                <div className="flex items-center gap-2">
                                    <Link
                                        href={route(
                                            "dashboard.products.edit",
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
