import type {
  ApiResponse,
  PageResponse,
  SuccessResponse,
} from "../../../types/dto/api-response.dto";
import type {
  CreateRoadmapRequest,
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
  updateRoadmap: (
    id: string,
    roadmap: RoadmapResponse
  ): Promise<SuccessResponse<RoadmapResponse>> => {
    const url = `/api/roadmap/${id}`;
    return axiosInstance.put(url, roadmap);
  },
  createRoadmap: (
    roadmap: CreateRoadmapRequest
  ): Promise<ApiResponse<RoadmapResponse>> => {
    const url = "/api/roadmap";
    return axiosInstance.post(url, roadmap);
  },
};
