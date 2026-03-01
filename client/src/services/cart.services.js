import api from "../config/api";

export const getCart = () => api.get("/cart");

export const createCart = (data) => api.post("/cart", data);

export const updateCart = (id, data) => api.put(`/cart/${id}`, data);

export const deleteCart = (id) => api.delete(`/cart/${id}`);
