import api from "config/api";

export const getProducts = (params) => api.get("/products", { params });

export const getCategories = () => api.get("/categories");

export const getProductBySlug = (slug) => api.get(`/products/${slug}`);
