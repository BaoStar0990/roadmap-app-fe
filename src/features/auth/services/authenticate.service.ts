import type { ApiResponse } from "../../../types/dto/api-response.dto";
import axiosInstance from "./axios-instance";

export const authenticateService = {
  login: (username: string, password: string): Promise<ApiResponse<void>> => {
    const url = "/authentication/login";
    return axiosInstance.post(url, { username, password });
  },
  logout: (): Promise<void> => {
    const url = "/authentication/logout";
    return axiosInstance.post(url);
  },
};
