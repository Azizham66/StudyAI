"use client";

import { useState } from "react";

interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export default function Quiz({ questions }: { questions: QuizQuestion[] }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const handleOptionSelect = (option: string) => {
    if (showFeedback) return;
    setSelectedOption(option);
    setShowFeedback(true);
    if (option === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setShowFeedback(false);
    } else {
      setQuizFinished(true);
    }
  };

  if (quizFinished) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-zinc-200 p-12 text-center">
        <h2 className="text-3xl font-bold text-zinc-900 mb-4">Quiz Finished!</h2>
        <p className="text-xl text-zinc-600 mb-8">
          Your score: <span className="font-bold text-blue-600">{score}</span> / {questions.length}
        </p>
        <button
          onClick={() => window.location.reload()}
          className="px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
        >
          Try Another PDF
        </button>
      </div>
    );
  }

  const q = questions[currentQuestion];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-zinc-200 p-8">
      <div className="mb-8 flex justify-between items-center">
        <span className="text-sm font-medium text-zinc-500">
          Question {currentQuestion + 1} of {questions.length}
        </span>
        <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold uppercase tracking-wider">
          Quiz
        </span>
      </div>

      <h3 className="text-2xl font-bold text-zinc-900 mb-8">{q.question}</h3>

      <div className="space-y-4">
        {q.options.map((option, idx) => (
          <button
            key={idx}
            onClick={() => handleOptionSelect(option)}
            disabled={showFeedback}
            className={`w-full p-5 text-left rounded-xl border-2 transition-all ${
              showFeedback
                ? option === q.correctAnswer
                  ? "border-green-500 bg-green-50"
                  : selectedOption === option
                  ? "border-red-500 bg-red-50"
                  : "border-zinc-100"
                : "border-zinc-100 hover:border-blue-400 hover:bg-blue-50"
            }`}
          >
            <div className="flex items-center">
              <span className="w-8 h-8 flex items-center justify-center rounded-full bg-zinc-100 mr-4 text-sm font-bold text-zinc-500">
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="text-lg font-medium text-zinc-800">{option}</span>
            </div>
          </button>
        ))}
      </div>

      {showFeedback && (
        <div className="mt-8 animate-in fade-in slide-in-from-top-4">
          <div className={`p-6 rounded-xl ${selectedOption === q.correctAnswer ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"}`}>
            <p className="font-bold mb-2">
              {selectedOption === q.correctAnswer ? "Correct!" : "Incorrect"}
            </p>
            <p className="text-sm opacity-90">{q.explanation}</p>
          </div>
          <button
            onClick={handleNext}
            className="mt-6 w-full py-4 bg-zinc-900 text-white rounded-xl font-bold hover:bg-zinc-800 transition-colors"
          >
            {currentQuestion + 1 === questions.length ? "See Results" : "Next Question"}
          </button>
        </div>
      )}
    </div>
  );
}
