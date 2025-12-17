import type {
  AIGeneratedRoadmapResponse,
  ChatContentNodeRequest,
  ChatContentNodeResponse,
  QuestionListResponse,
} from "../../../types/dto/ai.dto";
import axiosInstance from "./axios-instance";

export const AIService = {
  getAIQuiz: (
    roadmapId: string,
    title: string,
    userId: string
  ): Promise<QuestionListResponse> => {
    const url = "/chat";

    return axiosInstance.post(url, { roadmapId, title, userId });
  },

  generateRoadmap: (prompt: string): Promise<AIGeneratedRoadmapResponse> => {
    const url = "/generate-roadmap";
    return axiosInstance.post(url, { prompt });
  },

  chatContentNode: (
    request: ChatContentNodeRequest
  ): Promise<ChatContentNodeResponse> => {
    const url = "/node/ask";
    return axiosInstance.post(url, request);
  },
};
