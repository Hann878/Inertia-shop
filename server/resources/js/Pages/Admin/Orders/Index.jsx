import PageTitle from "@/Components/atoms/PageTitle";
import DataTable from "@/Components/molecules/DataTable";
import { STATUS_MAPPER } from "@/constants";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { formatThousand, withCurrency } from "@/utils";
import { Link, router } from "@inertiajs/react";

export default function Index({ orders }) {
    const { data, ...pagination } = orders;

    const handleSearch = (value) => {
        router.get(
            route("dashboard.orders.index", {
                search: value,
            })
        );
    };

    const handleDelete = (id) => {
        const confirmed = confirm("Are you sure ?");
        if (!confirmed) return;

        router.delete(route("dashboard.orders.destroy", id));
    };

    return (
        <DashboardLayout>
            <PageTitle
                title="Orders"
                links={[
                    {
                        title: "Orders",
                        active: false,
                        url: "/dashboard/orders",
                    },
                ]}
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
                    { title: "Order Code", dataIndex: "order_code" },
                    {
                        title: "Customer Name",
                        dataIndex: "user",
                        render: (_, __, record) => {
                            return record?.user?.name;
                        },
                    },
                    {
                        title: "Grand Total",
                        dataIndex: "grand_total",
                        render: (value) => withCurrency(formatThousand(value)),
                    },
                    {
                        title: "Status",
                        dataIndex: "status",
                        render: (value) => {
                            return (
                                <>
                                    <span
                                        className={`badge ${STATUS_MAPPER[value].className}`}
                                    >
                                        {STATUS_MAPPER[value].label}
                                    </span>
                                </>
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
                                            "dashboard.orders.edit",
                                            value
                                        )}
                                        className="btn btn-sm btn-success"
                                    >
                                        Edit
                                    </Link>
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
