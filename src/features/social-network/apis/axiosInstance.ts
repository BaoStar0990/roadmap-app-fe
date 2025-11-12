import axios from "axios";
import { API_SOCIAL_CONFIG } from "../../../constants/api-config";

const axiosInstance = axios.create({
  baseURL: API_SOCIAL_CONFIG.BASE_URL || "http://localhost:8386/api",
  timeout: 10000,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

axiosInstance.interceptors.request.use(
  (config) => { 
    // const token = localStorage.getItem("token");
    // if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response.data,
  (error) => {
    // if (error.response?.status === 401) {
    //   console.warn("Unauthorized, redirecting to login...");
    //   // Example: window.location = "/login";
    // }
    return Promise.reject(error);
  }
);


export default axiosInstance;