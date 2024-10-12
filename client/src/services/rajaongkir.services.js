import api from "config/api";

export const getProvinces = () => api.get("/rajaongkir/provinces");

export const getCities = (provinceId) =>
  api.get(`/rajaongkir/cities/${provinceId}`);

export const calculateShippingCost = (destinationId) =>
  api.post("/rajaongkir/cost", { destination_id: destinationId });
