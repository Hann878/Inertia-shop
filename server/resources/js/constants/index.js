export const STATUS_MAPPER = {
    1: {
        label: "Pending Payment",
        className: "badge-error",
    },
    2: {
        label: "Processing",
        className: "badge-secondary",
    },
    3: {
        label: "Ready to Ship",
        className: "badge-info",
    },
    4: {
        label: "Shipped",
        className: "badge-warning",
    },
    5: {
        label: "Completed",
        className: "badge-success",
    },
    6: {
        label: "Cancelled",
        className: "badge-error",
    },
};

export const STATUS_OPTIONS = Object.keys(STATUS_MAPPER).map((key) => {
    return {
        label: STATUS_MAPPER[key].label,
        value: key,
    };
});

export const PAYMENT_STATUS_MAPPER = {
    1: {
        label: "Unpaid",
        className: "badge-error",
    },
    2: {
        label: "Paid",
        className: "badge-success",
    },
    3: {
        label: "Expired",
        className: "badge-warning",
    },
    4: {
        label: "Cancelled",
        className: "badge-secondary",
    },
};
