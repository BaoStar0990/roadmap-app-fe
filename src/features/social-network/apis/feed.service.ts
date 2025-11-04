import type { ApiResponse } from "../../../types/dto/api-response.dto";
import axiosInstance from "./axiosInstance";

export const feedService = {
  getFeeds: (): Promise<ApiResponse<any>> => {
    const url = "/feeds";
    return axiosInstance.get(url);
  },
};