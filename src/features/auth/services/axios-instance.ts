import axios from "axios";
import { API_PROFILE_CONFIG } from "../../../constants/api-config";
import { StorageKeys } from "../../../constants/storage-key";

const axiosInstance = axios.create({
  baseURL: API_PROFILE_CONFIG.BASE_URL,
  timeout: API_PROFILE_CONFIG.TIMEOUT,
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
});

// Add a request interceptor
axiosInstance.interceptors.request.use(
  function (config) {
    // Do something before request is sent
    const accessToken = localStorage.getItem(StorageKeys.ACCESS_TOKEN);
    if (accessToken && config.headers) {
      config.headers["Authorization"] = `Bearer ${accessToken}`;
    }
    return config;
  },
  function (error) {
    // Do something with request error
    return Promise.reject(error);
  }
);

// Add a response interceptor
axiosInstance.interceptors.response.use(
  function (response) {
    // Any status code that lie within the range of 2xx cause this function to trigger
    // Do something with response data
    return response.data;
  },
  function async(error) {
    const originalRequest = error.config;

    if (!error.response || error.response.status !== 401) {
      return Promise.reject(error);
    }
    // Avoid infinite loop
    if (originalRequest._retry) {
      return Promise.reject(error);
    }

    // Đánh dấu request đã retry 1 lần
    originalRequest._retry = true;

    if (error.response && error.response.status === 401) {
      console.log("Response: ", error.response.data);
      if (error.response.data?.code === 2003) {
        console.log("refresh token");
        const token = error.response.data?.result?.accessToken;
        if (token) {
          localStorage.setItem(StorageKeys.ACCESS_TOKEN, token);

          // Cập nhật token mới vào headers mặc định
          axiosInstance.defaults.headers.common[
            "Authorization"
          ] = `Bearer ${token}`;

          // Thêm token mới vào request gốc
          originalRequest.headers["Authorization"] = `Bearer ${token}`;

          // Retry request gốc với token mới
          return axiosInstance(originalRequest);
        }
      }
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
