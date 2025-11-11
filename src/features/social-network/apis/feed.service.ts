import type { ApiResponse } from "../../../types/dto/api-response.dto";
import axiosInstance from "./axiosInstance";

export const feedService = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getFeeds: (): Promise<ApiResponse<any>> => {
    const url = "/feeds";
    return axiosInstance.get(url);
  },
  getFeedDetail: (feedId: string): Promise<ApiResponse<any>> => {
    const url = `/feeds/${feedId}`;
    return axiosInstance.get(url);
  },
  reactFeed: (feedId: string, body: any): Promise<ApiResponse<any>> => {
    const url = `/feeds/${feedId}/react`;
    return axiosInstance.post(url, body);
  },
  unreactFeed: (feedId: string): Promise<ApiResponse<any>> => {
    const url = `/feeds/${feedId}/unreact`;
    return axiosInstance.post(url);
  },
  createFeed: (body: any): Promise<ApiResponse<any>> => {
    const url = `/feeds`;
    return axiosInstance.post(url, body);
  },
  updateFeed: (feedId: string, body: any): Promise<ApiResponse<any>> => {
    const url = `/feeds/${feedId}`;
    return axiosInstance.put(url, body);
  },
  deleteFeed: (feedId: string): Promise<ApiResponse<any>> => {
    const url = `/feeds/${feedId}`;
    return axiosInstance.delete(url);
  },
  createComment: (feedId: string, body: any): Promise<ApiResponse<any>> => {
    const url = `/feeds/${feedId}/comments`;
    return axiosInstance.post(url, body);
  },
  getUserProfile: (): Promise<ApiResponse<any>> => {
    const url = `/users/current`;
    return axiosInstance.get(url);
  },
  followUser: (userId: string, body: any): Promise<ApiResponse<any>> => {
    const url = `/users/${userId}/request`;
    return axiosInstance.post(url, body);
  },
};