"use client";

import { useState } from "react";

interface FlashcardProps {
  question: string;
  answer: string;
}

export default function Flashcard({ question, answer }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="group h-64 w-full [perspective:1000px] cursor-pointer"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div
        className={`relative h-full w-full rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d] ${
          isFlipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        {/* Front */}
        <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-white p-6 text-center [backface-visibility:hidden]">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">Question</span>
            <p className="mt-4 text-xl font-medium text-zinc-900">{question}</p>
          </div>
        </div>

        {/* Back */}
        <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-blue-50 p-6 text-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">Answer</span>
            <p className="mt-4 text-lg text-zinc-800">{answer}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
