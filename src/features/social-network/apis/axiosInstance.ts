import axios from "axios";
import { API_SOCIAL_CONFIG } from "../../../constants/api-config";
import { StorageKeys } from "../../../constants/storage-key";
import { getIsRefreshing, addSubscriber, setIsRefreshing, onRefreshed } from "../../../handlers/token-refresh-handler";
import { authenticateService } from "../../auth/services/authenticate.service";

const axiosInstance = axios.create({
  baseURL: API_SOCIAL_CONFIG.BASE_URL || "http://localhost:8386/api",
  timeout: 10000,
  withCredentials: true,
  headers: { 
    "Content-Type": "application/json",
    // "Cache-Control": "no-cache, no-store, must-revalidate",
    // "Pragma": "no-cache",
    // "Expires": "0"
  },

});

axiosInstance.interceptors.request.use(
  (config) => {
    // const token = localStorage.getItem("token");
    // if (token) config.headers.Authorization = `Bearer ${token}`;

    // Add cache-busting headers to every request
    // config.headers["Cache-Control"] = "no-cache, no-store, must-revalidate";
    // config.headers["Pragma"] = "no-cache";
    // config.headers["Expires"] = "0";
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    const originalRequest = error.config;
    console.log(error.response)

    if (!error.response || error.response.status !== 401) {
      return Promise.reject(error);
    }

    const code = error.response?.data?.code;

    if (code !== 1003 && code !== 2003 && code !== 2004 && code !== 3004) {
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
      console.log("CALLED")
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