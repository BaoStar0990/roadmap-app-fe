import type { ApiResponse } from "../../../types/dto/api-response.dto";
import type {
  RegisterRequest,
  UserResponse,
} from "../../../types/dto/user.dto";
import axiosInstance from "./axios-instance";

export const userService = {
  getProfile: (): Promise<ApiResponse<UserResponse>> => {
    const url = "/users/my-profile";
    return axiosInstance.get(url);
  },
  register: (request: RegisterRequest): Promise<ApiResponse<UserResponse>> => {
    const url = "/users/register";
    return axiosInstance.post(url, request);
  },
};
