import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("INERTIA_SHOP_TOKEN");

  if (!token) return config;

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  return {
    ...config,
    headers: {
      ...config.headers,
      ...headers,
    },
  };
});

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    // Handle 401 Unauthorized

    return Promise.reject(error);
  }
);

export default api;
