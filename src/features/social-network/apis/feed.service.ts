import type { ApiResponse } from "../../../types/dto/api-response.dto";
import axiosInstance from "./axiosInstance";

export const feedService = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getFeeds: (): Promise<ApiResponse<any>> => {
    const url = "/feeds";
    return axiosInstance.get(url);
  },
};