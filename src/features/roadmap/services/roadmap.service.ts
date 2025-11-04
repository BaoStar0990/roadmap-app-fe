import type {
  ApiResponse,
  PageResponse,
} from "../../../types/dto/api-response.dto";
import type {
  CreateRoadmapRequest,
  RoadmapCategory,
  RoadmapResponse,
} from "../../../types/dto/roadmap.dto";
import axiosInstance from "./axios-instance";

export const RoadmapService = {
  getMyRoadmap: ({
    size,
    page,
  }: {
    size: number;
    page: number;
  }): Promise<ApiResponse<PageResponse<RoadmapResponse>>> => {
    const url = "/api/roadmap/my-roadmap";
    const params = { size, page };
    return axiosInstance.get(url, { params });
  },
  getRoadmapById: (id: string): Promise<ApiResponse<RoadmapResponse>> => {
    const url = `/api/roadmap/${id}`;
    return axiosInstance.get(url);
  },
  createRoadmap: (
    roadmap: CreateRoadmapRequest
  ): Promise<ApiResponse<RoadmapResponse>> => {
    const url = "/api/roadmap";
    return axiosInstance.post(url, roadmap);
  },
  getRoadmapCategories: (): Promise<ApiResponse<RoadmapCategory[]>> => {
    const url = "/api/roadmap-category";
    return axiosInstance.get(url);
  },
};
