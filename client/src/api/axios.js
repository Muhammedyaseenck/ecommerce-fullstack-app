import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

// Runs before every request: attach the JWT access token if we have one.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;