import DataLabel from "@/Components/atoms/DataLabel";
import FormInput from "@/Components/atoms/FormInput";
import FormSelect from "@/Components/atoms/FormSelect";
import PageSection from "@/Components/atoms/PageSection";
import PageTitle from "@/Components/atoms/PageTitle";
import {
    PAYMENT_STATUS_MAPPER,
    STATUS_MAPPER,
    STATUS_OPTIONS,
} from "@/constants";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { formatThousand, parseDateFromUnix, withCurrency } from "@/utils";
import { router, useForm } from "@inertiajs/react";
import axios from "axios";
import React from "react";
import { BsTruck } from "react-icons/bs";
import { HiOutlinePrinter, HiPrinter } from "react-icons/hi2";
import { toast } from "sonner";

export default function Edit({ order }) {
    const { data, setData, processing, put, errors } = useForm({
        status: order?.status,
        resi_code: order?.resi_code,
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        put(route("dashboard.orders.update", order.id));
    };

    const checkExpiration = async () => {
        const response = await axios.post(
            "/dashboard/orders/expiration/" + order?.invoice?.id
        );
        if (response.data.success) {
            window.open(
                order?.invoice?.payment_url,
                "_blank",
                "noopener,noreferrer"
            );
        } else {
            toast.error("Payment link is expired");
            router.reload();
        }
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
                    {
                        title: `Edit Order : #${order?.order_code}`,
                        active: true,
                        url: "#",
                    },
                ]}
            />
            <PageSection
                title="Order Information"
                header={
                    <div className="flex items-center gap-2">
                        {order?.invoice?.status == "1" && (
                            <button
                                onClick={() => checkExpiration()}
                                target="_blank"
                                rel="noreferrer noopener"
                                className="btn btn-outline btn-sm"
                            >
                                Payment Link
                            </button>
                        )}
                        {/* <button className="btn btn-outline btn-sm">
                            <HiOutlinePrinter /> Print Shipping Label
                        </button> */}
                    </div>
                }
            >
                <div className="grid grid-cols-[40%_60%] gap-12">
                    <form onSubmit={handleSubmit} className="space-y-2">
                        <DataLabel
                            label="Order Code"
                            value={order?.order_code}
                        />
                        <DataLabel
                            label="Order Date"
                            value={order?.order_date}
                        />
                        {order?.invoice?.status == "2" && (
                            <DataLabel
                                label="Paid At"
                                value={parseDateFromUnix(
                                    order?.invoice?.paid_at
                                )}
                            />
                        )}

                        <DataLabel
                            label="Status"
                            value={STATUS_MAPPER[order?.status].label}
                        />
                        <DataLabel
                            label="Payment Status"
                            value={
                                PAYMENT_STATUS_MAPPER[order?.invoice?.status]
                                    .label
                            }
                        />
                        <FormSelect
                            label="Edit Status"
                            value={data?.status}
                            onChange={(e) => setData("status", e.target.value)}
                            error={errors?.status}
                            options={STATUS_OPTIONS}
                        />
                        <FormInput
                            label="No Resi"
                            value={data?.resi_code}
                            onChange={(e) =>
                                setData("resi_code", e.target.value)
                            }
                            error={errors?.resi_code}
                            disabled={data?.status != "4"}
                        />
                        <div>
                            <button
                                disabled={processing}
                                type="submit"
                                className="btn btn-success w-full mt-2"
                            >
                                {processing ? "Saving..." : "Save"}
                            </button>
                        </div>
                    </form>
                    <div className="grid grid-cols-2">
                        <div>
                            <p className="mb-3">Billing Information</p>
                            <table className="text-sm">
                                <tr>
                                    <td className="p-1">Name</td>
                                    <td className="font-bold p-1">
                                        {order?.user?.detail?.billing_name}
                                    </td>
                                </tr>
                                <tr>
                                    <td className="p-1">Email</td>
                                    <td className="font-bold p-1">
                                        {order?.user?.detail?.billing_email}
                                    </td>
                                </tr>
                                <tr>
                                    <td className="p-1">Phone</td>
                                    <td className="font-bold p-1">
                                        {order?.user?.detail?.billing_phone}
                                    </td>
                                </tr>
                            </table>
                        </div>
                        <div>
                            <p className="mb-3">Shipping Information</p>
                            <table className="text-sm">
                                <tr>
                                    <td className="p-1">Name</td>
                                    <td className="font-bold p-1">
                                        {
                                            order?.shipping_address_detail
                                                ?.shipping_name
                                        }
                                    </td>
                                </tr>
                                <tr>
                                    <td className="p-1 align-top">Address</td>
                                    <td className="font-bold p-1">
                                        <span>
                                            {
                                                order?.shipping_address_detail
                                                    ?.shipping_address
                                            }
                                        </span>
                                        <span>
                                            {
                                                order?.shipping_address_detail
                                                    ?.shipping_city_name
                                            }{" "}
                                            -{" "}
                                            {
                                                order?.shipping_address_detail
                                                    ?.shipping_province_name
                                            }
                                        </span>
                                    </td>
                                </tr>
                                <tr>
                                    <td className="p-1">Email</td>
                                    <td className="font-bold p-1">
                                        {
                                            order?.shipping_address_detail
                                                ?.shipping_email
                                        }
                                    </td>
                                </tr>
                                <tr>
                                    <td className="p-1">Phone</td>
                                    <td className="font-bold p-1">
                                        {
                                            order?.shipping_address_detail
                                                ?.shipping_phone
                                        }
                                    </td>
                                </tr>
                            </table>
                        </div>
                    </div>
                </div>
            </PageSection>
            <PageSection title="Product Information">
                <table className="table">
                    <thead>
                        <tr>
                            <th>No</th>
                            <th>Product Title</th>
                            <th>Price</th>
                            <th>Quantity</th>
                            <th>Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>
                        {order?.order_items?.map((orderItem) => {
                            return (
                                <tr>
                                    <td>1</td>
                                    <td>
                                        <div className="flex items-center gap-2">
                                            <img
                                                src={
                                                    orderItem?.product_thumbnail
                                                }
                                                alt="product"
                                                className="w-16 h-16"
                                            />
                                            <span>
                                                {orderItem?.product_title}
                                            </span>
                                        </div>
                                    </td>
                                    <td>
                                        {withCurrency(
                                            formatThousand(
                                                orderItem?.product_price
                                            )
                                        )}
                                    </td>
                                    <td>{orderItem?.qty}x</td>
                                    <td>
                                        {withCurrency(
                                            formatThousand(orderItem?.subtotal)
                                        )}
                                    </td>
                                </tr>
                            );
                        })}

                        <tr>
                            <td colSpan={4} className="text-right font-bold">
                                Sub total
                            </td>
                            <td>
                                {withCurrency(formatThousand(order?.subtotal))}
                            </td>
                        </tr>
                        <tr>
                            <td colSpan={4} className="text-right font-bold">
                                <span className="flex items-center justify-end gap-2">
                                    <BsTruck /> Shipping Service:{" "}
                                    {order?.shipping_detail?.name} -{" "}
                                    {order?.shipping_detail?.service_name} (
                                    {order?.shipping_detail?.etd}
                                    Days)
                                </span>
                            </td>
                            <td>
                                {withCurrency(
                                    formatThousand(order?.shipping_cost)
                                )}
                            </td>
                        </tr>
                        <tr>
                            <td colSpan={4} className="text-right font-bold">
                                Tax (11%)
                            </td>
                            <td>{withCurrency(formatThousand(order?.tax))}</td>
                        </tr>
                        <tr>
                            <td
                                colSpan={4}
                                className="text-right font-bold text-xl"
                            >
                                Grand Total
                            </td>
                            <td className="text-xl font-bold">
                                {withCurrency(
                                    formatThousand(order?.grand_total)
                                )}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </PageSection>
        </DashboardLayout>
    );
}
