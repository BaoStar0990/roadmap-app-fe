import { useEffect, useState } from "react";
import MultiChoiceQuiz from "../features/roadmap/components/quizz/MultiChoiceQuiz";
import type { QuestionResponse } from "../types/dto/ai.dto";
import { AIService } from "../features/ai/service/ai.service";
import { useLocation, useNavigate } from "react-router-dom";

const MultiChoiceQuizPage = () => {
  const { state } = useLocation();
  const { roadmapId, title } = state || {};

  const navigate = useNavigate();

  const [quizData, setQuizData] = useState<QuestionResponse[]>([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [currentQuestion, setCurrentQuestion] = useState<QuestionResponse>();
  const [progressPercent, setProgressPercent] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleNextQuestion = () => {
    if (currentIndex < quizData.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      setCurrentQuestion(quizData.at(nextIndex));
    }
  };
  const handleFinish = () => {
    navigate(`/roadmap/${roadmapId}`);
  };
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await AIService.getAIQuiz(roadmapId, title, "123");
        setLoading(false);
        setQuizData(response.questions || []);
      } catch (err) {
        console.log(err);
      }
    };
    fetchData();
  }, []);
  useEffect(() => {
    if (quizData.length !== 0) {
      setCurrentIndex(0);
      setCurrentQuestion(quizData.at(0));
    }
  }, [quizData]);
  return (
    <div className="w-full bg-white relative">
      {loading ? (
        <QuizSkeleton />
      ) : (
        <MultiChoiceQuiz
          questionNumber={currentIndex + 1}
          totalQuestions={quizData.length}
          progressPercent={progressPercent}
          questionText={currentQuestion?.questionText || ""}
          options={currentQuestion?.options || []}
          onSetProgressPercent={setProgressPercent}
          onNextQuestion={handleNextQuestion}
          handleFinish={handleFinish}
        />
      )}
    </div>
  );
};
const QuizSkeleton = () => {
  return (
    <div className="min-h-screen p-6 sm:p-8 md:p-12 max-w-4xl mx-auto animate-pulse">
      {/* Header skeleton */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <div className="h-4 w-40 bg-gray-200 rounded"></div>
          <div className="h-4 w-24 bg-gray-200 rounded"></div>
        </div>

        <div className="h-2 bg-gray-200 rounded-full w-full"></div>
      </div>

      {/* Question text */}
      <div className="h-8 w-3/4 bg-gray-200 rounded mb-8"></div>

      {/* Options skeleton */}
      <div className="space-y-4 mb-16">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center">
            <div className="h-6 w-6 bg-gray-200 rounded mr-4"></div>
            <div className="h-5 w-1/2 bg-gray-200 rounded"></div>
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div className="flex space-x-4">
        <div className="h-12 w-32 bg-gray-200 rounded"></div>
        <div className="h-12 w-32 bg-gray-200 rounded"></div>
      </div>
    </div>
  );
};
export default MultiChoiceQuizPage;
