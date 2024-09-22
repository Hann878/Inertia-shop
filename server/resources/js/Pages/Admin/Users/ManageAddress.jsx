import FormInput from "@/Components/atoms/FormInput";
import FormSelect from "@/Components/atoms/FormSelect";
import PageSection from "@/Components/atoms/PageSection";
import PageTitle from "@/Components/atoms/PageTitle";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { useForm } from "@inertiajs/react";
import axios from "axios";
import { useEffect, useState } from "react";

export default function ManageAddress({ address, user }) {
    const isEditing = address ? true : false;
    const title = isEditing ? "Edit User Address" : "Create User Address";

    const { data, setData, processing, put, errors, post } = useForm({
        user_id: user?.id,
        title: address?.title ?? "",
        shipping_name: address?.shipping_name ?? "",
        shipping_phone: address?.shipping_phone ?? "",
        shipping_email: address?.shipping_email ?? "",
        shipping_province_id: address?.shipping_province_id ?? "",
        shipping_city_id: address?.shipping_city_id ?? "",
        shipping_subdistrict_name: address?.shipping_subdistrict_name ?? "",
        shipping_address: address?.shipping_address ?? "",
    });
    const [provinces, setProvinces] = useState([]);
    const [cities, setCities] = useState([]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (address) {
            put(route("dashboard.user-addresses.update", address.id));
        } else {
            post(route("dashboard.user-addresses.store"));
        }
    };

    useEffect(() => {
        axios.get("/api/rajaongkir/provinces").then((response) => {
            setProvinces(
                response?.data?.data.map((item) => ({
                    label: item.province,
                    value: item.id,
                }))
            );
            if (!data?.shipping_province_id) {
                setData("shipping_province_id", response?.data?.data[0].id);
            }
        });
    }, []);

    useEffect(() => {
        if (data?.shipping_province_id)
            axios
                .get("/api/rajaongkir/cities/" + data?.shipping_province_id)
                .then((response) => {
                    setCities(
                        response?.data?.data.map((item) => ({
                            label: `${item.type} ${item.city_name}`,
                            value: item.id,
                        }))
                    );
                    if (!data?.shipping_city_id) {
                        setData("shipping_city_id", response?.data?.data[0].id);
                    }
                });
    }, [data?.shipping_province_id]);

    return (
        <DashboardLayout>
            <PageTitle
                title={title}
                links={[
                    { title: "Users", active: false, url: "/dashboard/users" },
                    {
                        title: "Detail User",
                        active: false,
                        url: "/dashboard/users/" + user?.id,
                    },
                    { title: title, active: true },
                ]}
            />
            <PageSection title={`Form ${title}`}>
                <form onSubmit={handleSubmit}>
                    <div className="mt-3 text-right">
                        <FormInput
                            label="Title"
                            value={data?.title}
                            error={errors.title}
                            onChange={(e) => setData("title", e.target.value)}
                        />
                        <FormInput
                            label="Shipping Name"
                            value={data?.shipping_name}
                            error={errors.shipping_name}
                            onChange={(e) =>
                                setData("shipping_name", e.target.value)
                            }
                        />
                        <FormInput
                            label="Shipping Phone"
                            value={data?.shipping_phone}
                            error={errors.shipping_phone}
                            onChange={(e) =>
                                setData("shipping_phone", e.target.value)
                            }
                        />
                        <FormInput
                            label="Shipping Email"
                            value={data?.shipping_email}
                            error={errors.shipping_email}
                            onChange={(e) =>
                                setData("shipping_email", e.target.value)
                            }
                        />
                        <div className="grid grid-cols-2 gap-3">
                            <FormSelect
                                label="Shipping Province"
                                options={provinces}
                                value={data?.shipping_province_id}
                                error={errors.shipping_province_id}
                                onChange={(e) =>
                                    setData(
                                        "shipping_province_id",
                                        e.target.value
                                    )
                                }
                            />
                            <FormSelect
                                label="Shipping City"
                                options={cities}
                                value={data?.shipping_city_id}
                                error={errors.shipping_city_id}
                                onChange={(e) =>
                                    setData("shipping_city_id", e.target.value)
                                }
                            />
                            <FormInput
                                label="Shipping Subdistrict"
                                value={data?.shipping_subdistrict_name}
                                error={errors.shipping_subdistrict_name}
                                onChange={(e) =>
                                    setData(
                                        "shipping_subdistrict_name",
                                        e.target.value
                                    )
                                }
                            />
                            <FormInput
                                label="Shipping Address"
                                value={data?.shipping_address}
                                error={errors.shipping_address}
                                onChange={(e) =>
                                    setData("shipping_address", e.target.value)
                                }
                            />
                        </div>
                        <button
                            className="btn btn-success mt-4"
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
