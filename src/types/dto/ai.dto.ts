export type MultiAIQuiz = {
  roadmapId: string;
  userId: string;
  title: string;
};

export type OptionResponse = {
  id: number;
  text: string;
  correct: boolean;
};

export type QuestionResponse = {
  questionText: string;
  options: OptionResponse[];
};

export type QuestionListResponse = {
  questions: QuestionResponse[];
};

// AI Generated Roadmap Types
export type AIResourceResponse = {
  title: string;
  url: string;
};

export type AIPositionResponse = {
  x: number;
  y: number;
};

export type AINodeResponse = {
  nodeId: string;
  label: string;
  content: string;
  nodeType: string;
  resources: AIResourceResponse[];
  position: AIPositionResponse;
};

export type AIEdgeResponse = {
  edgeId: string;
  source: string;
  target: string;
};

export type AIGeneratedRoadmapResponse = {
  name: string;
  description: string;
  nodes: AINodeResponse[];
  edges: AIEdgeResponse[];
};

export type AIGenerateRoadmapRequest = {
  prompt: string;
};

export type ChatContentNodeRequest = {
  roadmapId: string;
  nodeId: string;
  userId: string;
  question: string;
};

export type ChatContentNodeResponse = {
  roadmapId: string;
  nodeId: string;
  question: string;
  resultContent: string;
};
