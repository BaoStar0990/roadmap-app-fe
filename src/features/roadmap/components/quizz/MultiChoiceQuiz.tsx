import React, { useEffect, useState } from "react";

export interface AnswerOption {
  id: number;
  text: string;
}

export interface QuizQuestionProps {
  questionNumber: number;
  totalQuestions: number;
  progressPercent: number;
  questionText: string;
  options: AnswerOption[];
  onSetProgressPercent: (percent: number) => void;
  onNextQuestion: () => void;
}

const MultiChoiceQuiz: React.FC<QuizQuestionProps> = ({
  questionNumber,
  totalQuestions,
  progressPercent,
  questionText,
  options,
  onSetProgressPercent,
  onNextQuestion,
}) => {
  const [optionChecked, setOptionChecked] = useState<number>(-1);
  const handleOptionClick = (id: number) => {
    setOptionChecked(id);
  };
  const [isCorrectAnswer, setIsCorrectAnswer] = useState<boolean | null>(null);

  const onCheckAnswer = () => {
    console.log("Checking answer...");
    setIsCorrectAnswer(true);
    onSetProgressPercent(progressPercent + 100 / totalQuestions);
  };
  useEffect(() => {
    setOptionChecked(-1);
    setIsCorrectAnswer(null);
  }, [questionText, options]);
  return (
    <div className="min-h-screen bg-white p-6 sm:p-8 md:p-12 font-sans max-w-4xl mx-auto">
      {/* 1. Header/Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-gray-600 mb-2 text-sm">
          {/* Navigation */}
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
          {/* Completion Percentage */}
          <span className="font-medium text-sm">
            {Math.round(progressPercent * 100) / 100}% complete
          </span>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-black rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
      </div>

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
                  className="h-4 w-4 text-white" // tick màu trắng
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
          onClick={onNextQuestion}
          disabled={isCorrectAnswer !== null}
          className={`w-full sm:w-auto px-10 py-3 text-lg font-medium bg-gray-100 text-gray-800 
            rounded-md shadow hover:bg-gray-200 transition duration-150
            ${isCorrectAnswer !== null && "cursor-not-allowed opacity-60"}
            `}
        >
          Skip Question
        </button>

        {isCorrectAnswer !== null ? (
          <button
            onClick={onNextQuestion}
            className="w-full sm:w-auto px-10 py-3 text-lg font-medium bg-black text-white rounded-md shadow-lg hover:bg-gray-600 transition duration-150"
          >
            Next Question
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
    </div>
  );
};

export default MultiChoiceQuiz;
