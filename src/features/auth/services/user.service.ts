import type {
  ApiResponse,
  PageResponse,
} from "../../../types/dto/api-response.dto";
import type {
  RegisterRequest,
  UserEmailResponse,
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
  updateProfile: (
    profile: Partial<UserResponse>
  ): Promise<ApiResponse<UserResponse>> => {
    const url = "/users";
    return axiosInstance.put(url, profile);
  },
  updateAvatar: (file: File): Promise<ApiResponse<string>> => {
    const url = "/users/update-avatar";
    const formData = new FormData();
    formData.append("file", file);

    return axiosInstance.post(url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
  changePassword: ({
    oldPassword,
    newPassword,
  }: {
    oldPassword: string;
    newPassword: string;
  }): Promise<ApiResponse<void>> => {
    const url = "/users/change-password";
    return axiosInstance.post(url, { oldPassword, newPassword });
  },
  forgotPassword: (email: string): Promise<ApiResponse<void>> => {
    const url = "/users/forgot-password";
    return axiosInstance.post(url, { email });
  },
  getEmailsOfUser: (
    email?: string,
    userId?: string,
    page: number = 0,
    size: number = 10
  ): Promise<ApiResponse<PageResponse<UserEmailResponse[]>>> => {
    return axiosInstance.get("/users", {
      params: {
        page,
        size,
        email,
        userId,
      },
    });
  },
  getUsersBulk: ({
    userIds,
  }: {
    userIds: string[];
  }): Promise<ApiResponse<UserEmailResponse[]>> => {
    return axiosInstance.post("/users/bulk", { userIds });
  },
};
