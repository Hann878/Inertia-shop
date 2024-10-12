import api from "config/api";

export const getUserAddresses = () => api.get("/user-addresses");

export const getUserAddress = (id) => api.get(`/user-addresses/${id}`);

export const createUserAddress = (data) => api.post("/user-addresses", data);

export const updateUserAddress = (id, data) =>
  api.put(`/user-addresses/${id}`, data);

export const deleteUserAddress = (id) => api.delete(`/user-addresses/${id}`);

export const updateUserDetail = (data) => api.put("/user-detail", data);
