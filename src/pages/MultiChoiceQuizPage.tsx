import { useState } from "react";
import MultiChoiceQuiz from "../features/roadmap/components/quizz/MultiChoiceQuiz";

const MultiChoiceQuizPage = () => {
  const quizData = [
    {
      questionText:
        "Which component is responsible for executing Java bytecode?",
      options: [
        { id: 1, text: "Java Development Kit (JDK)" },
        { id: 2, text: "Java Runtime Environment (JRE)" },
        { id: 3, text: "Java Virtual Machine (JVM)" },
        { id: 4, text: "Java Compiler (javac)" },
      ],
    },
    {
      questionText: "Which keyword is used to inherit a class in Java?",
      options: [
        { id: 1, text: "implements" },
        { id: 2, text: "extends" },
        { id: 3, text: "inherits" },
        { id: 4, text: "super" },
      ],
    },
    {
      questionText: "Which collection guarantees no duplicate elements?",
      options: [
        { id: 1, text: "ArrayList" },
        { id: 2, text: "HashSet" },
        { id: 3, text: "LinkedList" },
        { id: 4, text: "Vector" },
      ],
    },
    {
      questionText: "Which method starts the execution of a Java program?",
      options: [
        { id: 1, text: "init()" },
        { id: 2, text: "run()" },
        { id: 3, text: "main()" },
        { id: 4, text: "start()" },
      ],
    },
    {
      questionText: "Which keyword prevents a class from being inherited?",
      options: [
        { id: 1, text: "final" },
        { id: 2, text: "static" },
        { id: 3, text: "private" },
        { id: 4, text: "sealed" },
      ],
    },
    {
      questionText: "Which of the following is NOT a Java primitive type?",
      options: [
        { id: 1, text: "char" },
        { id: 2, text: "String" },
        { id: 3, text: "boolean" },
        { id: 4, text: "byte" },
      ],
    },
    {
      questionText:
        "Which interface is used for functional programming in Java?",
      options: [
        { id: 1, text: "Runnable" },
        { id: 2, text: "Callable" },
        { id: 3, text: "FunctionalInterface" },
        { id: 4, text: "Supplier" },
      ],
    },
    {
      questionText: "Which exception is a checked exception?",
      options: [
        { id: 1, text: "NullPointerException" },
        { id: 2, text: "IOException" },
        { id: 3, text: "ArithmeticException" },
        { id: 4, text: "ArrayIndexOutOfBoundsException" },
      ],
    },
    {
      questionText: "What does JVM stand for?",
      options: [
        { id: 1, text: "Java Virtual Machine" },
        { id: 2, text: "Java Visual Memory" },
        { id: 3, text: "Java Verified Manager" },
        { id: 4, text: "Java Variable Mode" },
      ],
    },
    {
      questionText: "Which keyword is used to handle exceptions?",
      options: [
        { id: 1, text: "try" },
        { id: 2, text: "error" },
        { id: 3, text: "throw" },
        { id: 4, text: "assert" },
      ],
    },
    {
      questionText: "Which collection preserves insertion order?",
      options: [
        { id: 1, text: "HashSet" },
        { id: 2, text: "TreeSet" },
        { id: 3, text: "LinkedHashSet" },
        { id: 4, text: "PriorityQueue" },
      ],
    },
    {
      questionText:
        "Which annotation is used in Spring Boot to mark a REST controller?",
      options: [
        { id: 1, text: "@RestController" },
        { id: 2, text: "@Controller" },
        { id: 3, text: "@Service" },
        { id: 4, text: "@Component" },
      ],
    },
    {
      questionText: "Which Spring annotation injects a bean automatically?",
      options: [
        { id: 1, text: "@Inject" },
        { id: 2, text: "@Autowired" },
        { id: 3, text: "@Qualifier" },
        { id: 4, text: "@Bean" },
      ],
    },
    {
      questionText: "Which HTTP method is typically used to update a resource?",
      options: [
        { id: 1, text: "GET" },
        { id: 2, text: "POST" },
        { id: 3, text: "PUT" },
        { id: 4, text: "DELETE" },
      ],
    },
    {
      questionText: "In Java, what is the size of an int?",
      options: [
        { id: 1, text: "8 bits" },
        { id: 2, text: "16 bits" },
        { id: 3, text: "32 bits" },
        { id: 4, text: "64 bits" },
      ],
    },
    {
      questionText: "Which part of JVM is responsible for memory management?",
      options: [
        { id: 1, text: "Class Loader" },
        { id: 2, text: "Execution Engine" },
        { id: 3, text: "Garbage Collector" },
        { id: 4, text: "JIT Compiler" },
      ],
    },
    {
      questionText: "Which collection is synchronized by default?",
      options: [
        { id: 1, text: "ArrayList" },
        { id: 2, text: "HashMap" },
        { id: 3, text: "Vector" },
        { id: 4, text: "TreeMap" },
      ],
    },
    {
      questionText: "Which keyword creates a new thread?",
      options: [
        { id: 1, text: "run" },
        { id: 2, text: "start" },
        { id: 3, text: "new" },
        { id: 4, text: "thread" },
      ],
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(
    quizData.at(currentIndex)
  );
  const [progressPercent, setProgressPercent] = useState(0);
  const handleNextQuestion = () => {
    if (currentIndex < quizData.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      setCurrentQuestion(quizData.at(nextIndex));
    }
  };
  return (
    <div className="w-full bg-white">
      <MultiChoiceQuiz
        questionNumber={currentIndex + 1}
        totalQuestions={quizData.length}
        progressPercent={progressPercent}
        questionText={currentQuestion?.questionText || ""}
        options={currentQuestion?.options || []}
        onSetProgressPercent={setProgressPercent}
        onNextQuestion={handleNextQuestion}
      />
    </div>
  );
};

export default MultiChoiceQuizPage;
