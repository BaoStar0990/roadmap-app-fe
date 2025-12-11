import axios from "axios";
import { API_ROADMAP_CONFIG } from "../../../constants/api-config";
import { StorageKeys } from "../../../constants/storage-key";
import { authenticateService } from "../../auth/services/authenticate.service";
import {
  addSubscriber,
  getIsRefreshing,
  onRefreshed,
  setIsRefreshing,
} from "../../../handlers/token-refresh-handler";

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
  (response) => response.data,
  async (error) => {
    const originalRequest = error.config;

    if (!error.response || error.response.status !== 401) {
      return Promise.reject(error);
    }

    const code = error.response?.data?.code;

    if (code !== 1003 && code !== 2003 && code !== 2004) {
      return Promise.reject(error);
    }

    if (getIsRefreshing()) {
      return new Promise((resolve) => {
        addSubscriber(() => {
          resolve(axiosInstance(originalRequest));
        });
      });
    }

    setIsRefreshing(true);

    // token expired -> try refresh
    try {
      await authenticateService.refreshToken();
      originalRequest.withCredentials = true;
      // retry các request khác
      onRefreshed();
      // retry request gốc
      return axiosInstance(originalRequest);
    } catch (refreshErr) {
      // refresh thất bại -> logout
      localStorage.removeItem(StorageKeys.PROFILE);
      window.location.href = "/auth";
      return Promise.reject(refreshErr);
    } finally {
      setIsRefreshing(false);
    }
  }
);

export default axiosInstance;
