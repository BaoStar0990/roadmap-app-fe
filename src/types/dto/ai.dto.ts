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
