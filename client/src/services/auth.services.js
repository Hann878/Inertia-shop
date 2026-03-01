import api from "../config/api";

export const performLogin = (data) => api.post("/auth/login", data);

export const getMe = () => api.get("/auth/me");

export const performRegister = (data) => api.post("/auth/register", data);

export const performLogout = () => api.post("/auth/logout");
