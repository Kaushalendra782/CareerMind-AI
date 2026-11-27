import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://127.0.0.1:8000",
  timeout: 30000,
});

export const getDashboardData = async () => {
  const response = await API.get("/api/dashboard");
  return response.data;
};

export const checkBackendHealth = async () => {
  const response = await API.get("/api/health");
  return response.data;
};

export default API;