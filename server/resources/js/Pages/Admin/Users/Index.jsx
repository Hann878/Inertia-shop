import PageTitle from "@/Components/atoms/PageTitle";
import DataTable from "@/Components/molecules/DataTable";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { formatDate } from "@/utils";
import { Link, router } from "@inertiajs/react";

export default function Index({ users }) {
    const { data, ...pagination } = users;

    const handleSearch = (value) => {
        router.get(
            route("dashboard.users.index", {
                search: value,
            })
        );
    };

    const handleDelete = (id) => {
        const confirmed = confirm("Are you sure ?");
        if (!confirmed) return;

        router.delete(route("dashboard.users.destroy", id));
    };

    const handleSorterColumns = (sortField, sortDirection) => {
        router.get(
            route("dashboard.users.index", {
                sortField,
                sortDirection,
            })
        );
    };

    return (
        <DashboardLayout>
            <PageTitle
                title="Users"
                links={[
                    { title: "Users", active: false, url: "/dashboard/users" },
                ]}
                btnTitle="Add New User"
                btnLink="/dashboard/users/create"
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
                    { title: "Name", dataIndex: "name", sorter: true },
                    {
                        title: "Email",
                        dataIndex: "email",
                        render: (value, _, record) => {
                            return (
                                <span>
                                    {value}
                                    {record.email_verified_at && (
                                        <span className="btn btn-success btn-sm ml-3">
                                            Verified
                                        </span>
                                    )}
                                </span>
                            );
                        },
                    },
                    {
                        title: "Role",
                        dataIndex: "id",
                        render: (_, __, record) => {
                            return (
                                <div className="flex flex-wrap gap-2">
                                    {record?.roles?.map((role, index) => {
                                        return (
                                            <span
                                                key={`role-${index}`}
                                                className="btn btn-primary btn-sm btn-outline"
                                            >
                                                {role.display_name}
                                            </span>
                                        );
                                    })}
                                </div>
                            );
                        },
                    },
                    {
                        title: "Joined Date",
                        dataIndex: "created_at",
                        render: (value) => {
                            return formatDate(value);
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
                                            "dashboard.users.show",
                                            value
                                        )}
                                        className="btn btn-sm btn-outline"
                                    >
                                        Detail
                                    </Link>
                                    <Link
                                        href={route(
                                            "dashboard.users.edit",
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
                handleSorterColumns={handleSorterColumns}
            />
        </DashboardLayout>
    );
}
