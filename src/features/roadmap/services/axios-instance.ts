import axios from "axios";
import { API_ROADMAP_CONFIG } from "../../../constants/api-config";
import { redirectToLogin } from "../../../helper/NavigateHelper";

const axiosInstance = axios.create({
  baseURL: API_ROADMAP_CONFIG.BASE_URL,
  timeout: API_ROADMAP_CONFIG.TIMEOUT,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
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
        // Retry request gốc với token mới
        return axiosInstance(originalRequest);
      } else if (error.response.data?.code === 2004) {
        window.location.href = "/auth";
      }
      else if (error.response.data?.code === 1003) {
        redirectToLogin();
      }
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
