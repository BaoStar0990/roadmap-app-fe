import type {
  ApiResponse,
  PageResponse,
} from "../../../types/dto/api-response.dto";
import type {
  AccessStatusRoadmap,
  CreateRoadmapRequest,
  FileResponse,
  NodeTrackingResponse,
  NodeTrackingUpdate,
  RoadmapAccessPermission,
  RoadmapCategory,
  RoadmapResponse,
  RoadmapTrackingProgressResponse,
} from "../../../types/dto/roadmap.dto";
import axiosInstance from "./axios-instance";

export const RoadmapService = {
  getMyRoadmap: ({
    size,
    page,
    search,
  }: {
    size: number;
    page: number;
    search?: string;
  }): Promise<ApiResponse<PageResponse<RoadmapResponse[]>>> => {
    const url = "/api/roadmap/my-roadmap";
    const params = { size, page, search };
    return axiosInstance.get(url, { params });
  },
  getAccessibleRoadmaps: ({
    size,
    page,
    scope,
    search,
  }: {
    size: number;
    page: number;
    scope?: AccessStatusRoadmap;
    search?: string;
  }): Promise<ApiResponse<PageResponse<RoadmapResponse[]>>> => {
    const url = "/api/roadmap/accessible";
    const params = { size, page, scope, search };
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
  uploadFile: (file: File): Promise<ApiResponse<FileResponse>> => {
    const url = "/api/file/media/upload";
    const formData = new FormData();
    formData.set("file", file);
    return axiosInstance.post(url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
  getTracking: (
    roadmapId: string
  ): Promise<ApiResponse<RoadmapTrackingProgressResponse>> => {
    const url = `/api/roadmap-tracking-progress/${roadmapId}`;
    return axiosInstance.get(url);
  },
  getStatusOfANode: (
    roadmapId: string,
    nodeId: string
  ): Promise<ApiResponse<NodeTrackingResponse>> => {
    const url = `/api/roadmap-tracking-progress/${roadmapId}/${nodeId}`;
    return axiosInstance.get(url);
  },
  updateNodeTracking: (
    roadmapId: string,
    nodeTracking: NodeTrackingUpdate
  ): Promise<ApiResponse<boolean>> => {
    const url = `/api/roadmap-tracking-progress/${roadmapId}`;
    return axiosInstance.patch(url, nodeTracking);
  },
  uploadResource: (
    roadmapId: string,
    file: File
  ): Promise<ApiResponse<FileResponse>> => {
    const url = `/api/roadmap/resource/upload/file/${roadmapId}`;
    const formData = new FormData();
    formData.set("file", file);
    return axiosInstance.post(url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
  updateScopeRoadmap(
    roadmapId: string,
    scope: AccessStatusRoadmap
  ): Promise<ApiResponse<boolean>> {
    const url = `/api/roadmap/scope/${roadmapId}`;
    return axiosInstance.patch(url, { scope });
  },
  getRoadmapPermission(
    roadmapId: string
  ): Promise<ApiResponse<RoadmapAccessPermission[]>> {
    const url = `/api/roadmap/${roadmapId}/permissions`;
    return axiosInstance.get(url);
  },
  addRoadMapPermission(
    roadmapId: string,
    roadmapPermisisonRequest: RoadmapAccessPermission
  ): Promise<ApiResponse<RoadmapAccessPermission>> {
    const url = `/api/roadmap/scope/user/${roadmapId}`;
    return axiosInstance.post(url, roadmapPermisisonRequest);
  },
  removeRoadmapPermission(
    roadmapId: string,
    userId: string
  ): Promise<ApiResponse<RoadmapAccessPermission>> {
    const url = `/api/roadmap/scope/user/${roadmapId}`;
    return axiosInstance.delete(url, { data: { userId } });
  },
  deleteRoadmap(roadmapId: string): Promise<ApiResponse<boolean>> {
    const url = `/api/roadmap/${roadmapId}`;
    return axiosInstance.delete(url);
  },
  updateImageOfRoadmap(
    roadmapId: string,
    file: File
  ): Promise<ApiResponse<FileResponse>> {
    const url = `/api/roadmap/image/${roadmapId}`;
    const formData = new FormData();
    formData.set("file", file);
    return axiosInstance.patch(url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
};
