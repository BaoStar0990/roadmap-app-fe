import { StorageKeys } from "../../../constants/storage-key";
import type { ApiResponse } from "../../../types/dto/ApiResponse.dto";
import type { LoginResponse } from "../../../types/dto/authenticate.dto";
import axiosInstance from "./axios-instance";

export const authenticateService = {
  login: (
    username: string,
    password: string
  ): Promise<ApiResponse<LoginResponse>> => {
    const url = "/authentication/login";
    return axiosInstance.post(url, { username, password });
  },
  logout: (): Promise<void> => {
    const url = "/authentication/logout";
    const accessToken = localStorage.getItem(StorageKeys.ACCESS_TOKEN);
    return axiosInstance.post(url, { accessToken });
  },
};
