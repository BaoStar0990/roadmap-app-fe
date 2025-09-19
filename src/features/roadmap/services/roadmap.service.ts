import type { SuccessResponse } from "../../../types/dto/api-response.dto";
import type { RoadmapResponse } from "../../../types/dto/roadmap.dto";
import axiosInstance from "./axios-instance";

export const RoadmapService = {
  getAll: (): Promise<SuccessResponse<{ roadmaps: RoadmapResponse[] }>> => {
    const url = "/roadmap/allroadmap";
    return axiosInstance.get(url);
  },
  updateRoadmap: (
    id: string,
    roadmap: RoadmapResponse
  ): Promise<SuccessResponse<RoadmapResponse>> => {
    const url = `/roadmap/${id}`;
    return axiosInstance.put(url, roadmap);
  },
};
