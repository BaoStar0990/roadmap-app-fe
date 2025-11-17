import type { QuestionListResponse } from "../../../types/dto/ai.dto";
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
};
