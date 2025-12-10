import axios from "axios";
import { API_PROFILE_CONFIG } from "../../../constants/api-config";
import { StorageKeys } from "../../../constants/storage-key";

const axiosInstance = axios.create({
  baseURL: API_PROFILE_CONFIG.BASE_URL || "http://localhost:8082/profile",
  timeout: API_PROFILE_CONFIG.TIMEOUT,
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
});

// Add a request interceptor
axiosInstance.interceptors.request.use(
  function (config) {
    // Do something before request is sent

    return config;
  },
  function (error) {
    // Do something with request error
    return Promise.reject(error);
  }
);

// Add a response interceptor
axiosInstance.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    const originalRequest = error.config;

    if (!error.response || error.response.status !== 401) {
      return Promise.reject(error);
    }

    // nếu đã retry rồi => logout/redirect (tránh infinite loop)
    if (originalRequest._retry) {
      // alert("Session has expired. Please log in againjjgg.");
      localStorage.removeItem(StorageKeys.PROFILE);
      window.location.href = "/auth";
      return Promise.reject(error);
    }

    // đánh dấu đã retry 1 lần
    originalRequest._retry = true;

    const code = error.response?.data?.code;

    if (code === 1003 || code === 2003 || code === 2004) {
      // token expired -> try refresh
      try {
        // refresh thành công -> retry request gốc
        return axiosInstance(originalRequest);
      } catch (refreshErr) {
        // refresh thất bại -> logout
        localStorage.removeItem(StorageKeys.PROFILE);
        window.location.href = "/auth";
        return Promise.reject(refreshErr);
      }
    }

    // default -> reject
    return Promise.reject(error);
  }
);

export default axiosInstance;
