import PageTitle from "@/Components/atoms/PageTitle";
import DataTable from "@/Components/molecules/DataTable";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { Link, router } from "@inertiajs/react";

export default function Index({ roles }) {
    const { data, ...pagination } = roles;

    const handleSearch = (value) => {
        router.get(
            route("dashboard.roles.index", {
                search: value,
            })
        );
    };

    const handleDelete = (id) => {
        const confirmed = confirm("Are you sure ?");
        if (!confirmed) return;

        router.delete(route("dashboard.roles.destroy", id));
    };

    return (
        <DashboardLayout>
            <PageTitle
                title="Roles"
                links={[
                    { title: "Roles", active: false, url: "/dashboard/roles" },
                    { title: "Create Role", active: true },
                ]}
                btnTitle="Add New Role"
                btnLink="/dashboard/roles/create"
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
                    { title: "Role Name", dataIndex: "display_name" },
                    { title: "Key", dataIndex: "name" },
                    {
                        title: "Action",
                        dataIndex: "id",
                        render: (value) => {
                            return (
                                <div className="flex items-center gap-2">
                                    <Link
                                        href={route(
                                            "dashboard.roles.edit",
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
