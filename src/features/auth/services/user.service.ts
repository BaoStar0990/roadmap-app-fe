import type { ApiResponse } from "../../../types/dto/ApiResponse.dto";
import type { UserResponse } from "../../../types/dto/user.dto";
import axiosInstance from "./axios-instance";

export const userService = {
  getProfile: (): Promise<ApiResponse<UserResponse>> => {
    const url = "/users/my-profile";
    return axiosInstance.get(url);
  },
};
