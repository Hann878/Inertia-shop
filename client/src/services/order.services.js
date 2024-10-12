import api from "config/api";

export const performCheckout = (data) => api.post("/checkout", data);

export const getOrders = (params) => api.get("/orders", { params });

export const getOrder = (orderCode) => api.get(`/orders/${orderCode}`);
