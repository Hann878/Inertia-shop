export const ORDER_STATUS_MAPPER = {
  1: {
    label: "Pending Payment",
    className: "badge-pending-payment",
  },
  2: {
    label: "Processing",
    className: "badge-processing",
  },
  3: {
    label: "Ready to Ship",
    className: "badge-ready-to-ship",
  },
  4: {
    label: "Shipped",
    className: "badge-shipped",
  },
  5: {
    label: "Completed",
    className: "badge-completed",
  },
  6: {
    label: "Cancelled",
    className: "badge-cancelled",
  },
};

export const ORDER_STATUS_OPTIONS = Object.keys(ORDER_STATUS_MAPPER).map(
  (key) => {
    return {
      value: key,
      label: ORDER_STATUS_MAPPER[key].label,
    };
  }
);
