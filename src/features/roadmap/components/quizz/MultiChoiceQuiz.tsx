import React, { useEffect, useState } from "react";
import type { OptionResponse } from "../../../../types/dto/ai.dto";

export interface QuizQuestionProps {
  questionNumber: number;
  totalQuestions: number;
  progressPercent: number;
  questionText: string;
  options: OptionResponse[];
  onSetProgressPercent: (percent: number) => void;
  onNextQuestion: () => void;
  handleFinish: () => void;
}

const MultiChoiceQuiz: React.FC<QuizQuestionProps> = ({
  questionNumber,
  totalQuestions,
  progressPercent,
  questionText,
  options,
  onSetProgressPercent,
  onNextQuestion,
  handleFinish,
}) => {
  const [optionChecked, setOptionChecked] = useState<number>(-1);
  const [isCorrectAnswer, setIsCorrectAnswer] = useState<boolean | null>(null);
  // track số câu đúng
  const [score, setScore] = useState<number>(0);

  // hiển thị phần tổng kết
  const [showSummary, setShowSummary] = useState<boolean>(false);

  const handleOptionClick = (id: number) => {
    if (isCorrectAnswer !== null) return;
    setOptionChecked(id);
  };

  const onCheckAnswer = () => {
    if (isCorrectAnswer !== null) return;
    const selected = options.find((o) => o.id === optionChecked);
    if (selected?.correct) {
      setIsCorrectAnswer(true);
      setScore((s) => s + 1);
      onSetProgressPercent(progressPercent + 100 / totalQuestions);
    } else {
      setIsCorrectAnswer(false);
    }

    // nếu là câu cuối cùng -> hiện summary
    if (questionNumber === totalQuestions) {
      setShowSummary(true);
    }
  };

  useEffect(() => {
    setOptionChecked(-1);
    setIsCorrectAnswer(null);

    setShowSummary(false);
  }, [questionText, options]);

  const handleSkip = () => {
    if (questionNumber === totalQuestions) {
      setShowSummary(true);
      setIsCorrectAnswer(false);
      return;
    }
    onNextQuestion();
  };

  const handleNext = () => {
    if (questionNumber === totalQuestions) {
      setShowSummary(true);
      return;
    }
    onNextQuestion();
  };

  const scorePercent = Math.round((score / totalQuestions) * 100);

  return (
    <div className="min-h-screen bg-white p-6 sm:p-8 md:p-12 font-sans max-w-4xl mx-auto z-1000">
      {/* 1. Header/Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-gray-600 mb-2 text-sm">
          <div className="flex items-center">
            <button className="text-gray-400 hover:text-gray-600 mr-2 p-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <span className="font-medium">
              Question {questionNumber} of {totalQuestions}
            </span>
            <button className="text-gray-400 hover:text-gray-600 ml-2 p-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
          <span className="font-medium text-sm">
            {Math.round(progressPercent * 100) / 100}% complete
          </span>
        </div>

        <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-black rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
      </div>

      {/* Nếu đang hiển thị summary */}
      {showSummary ? (
        <div className="text-center py-12">
          <h2 className="text-2xl font-semibold mb-4">Kết quả bài quiz</h2>

          <div className="inline-block p-6 rounded-xl border shadow-sm">
            <div className="text-lg mb-2">You scored</div>
            <div className="text-4xl font-bold mb-2">
              {score} / {totalQuestions}
            </div>
            <div className="text-sm text-gray-600 mb-4">{scorePercent}%</div>

            <div className="flex justify-center gap-3">
              <button
                onClick={handleFinish}
                className="px-6 py-2 bg-black text-white rounded-md shadow hover:bg-gray-700 transition"
              >
                Finish
              </button>
              <button
                // onClick={() => {
                //   setShowSummary(false);
                // }}
                className="px-6 py-2 bg-gray-100 text-gray-800 rounded-md shadow hover:bg-gray-200 transition"
              >
                Back
              </button>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* 2. Question Text */}
          <h1 className="text-2xl sm:text-3xl font-semibold mb-10 leading-tight">
            {questionText}
          </h1>

          {/* 3. Answer Options */}
          <div className="space-y-4 mb-16">
            {options.map((option) => (
              <label
                key={option.id}
                className="flex items-center text-xl cursor-pointer select-none"
                onClick={() => handleOptionClick(option.id)}
              >
                <div
                  className={`h-6 w-6 border-2 rounded mr-4 flex items-center justify-center transition-colors duration-150 
                    ${
                      optionChecked === option.id
                        ? "bg-black border-black"
                        : "border-gray-400 hover:border-gray-600"
                    } ${
                    optionChecked === option.id && isCorrectAnswer === true
                      ? "bg-green-500 border-green-500"
                      : optionChecked === option.id && isCorrectAnswer === false
                      ? "bg-red-500 border-red-500"
                      : ""
                  }`}
                >
                  {optionChecked === option.id && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 text-white"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 13.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </div>

                <span className="text-gray-800">{option.text}</span>
              </label>
            ))}
          </div>

          {/* 4. Action Buttons */}
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button
              onClick={handleSkip}
              disabled={
                isCorrectAnswer !== null && questionNumber !== totalQuestions
              }
              className={`w-full sm:w-auto px-10 py-3 text-lg font-medium bg-gray-100 text-gray-800 
                rounded-md shadow hover:bg-gray-200 transition duration-150
                ${
                  isCorrectAnswer !== null && questionNumber !== totalQuestions
                    ? "cursor-not-allowed opacity-60"
                    : ""
                }
                `}
            >
              Skip Question
            </button>

            {isCorrectAnswer !== null ? (
              <button
                onClick={handleNext}
                className="w-full sm:w-auto px-10 py-3 text-lg font-medium bg-black text-white rounded-md shadow-lg hover:bg-gray-600 transition duration-150"
              >
                {questionNumber === totalQuestions
                  ? "Show Summary"
                  : "Next Question"}
              </button>
            ) : (
              <button
                disabled={optionChecked === -1}
                onClick={onCheckAnswer}
                className={`w-full sm:w-auto px-10 py-3 text-lg font-medium bg-black text-white rounded-md shadow-lg hover:bg-gray-600 transition duration-150
                   ${optionChecked === -1 && "cursor-not-allowed opacity-70"}
                  `}
              >
                Check Answer
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default MultiChoiceQuiz;
