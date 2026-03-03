"use client";

import { useState, useEffect } from "react";
import FlashcardComponent from "@/components/Flashcard";
import Quiz from "@/components/Quiz";
import NoteCard from "@/components/NoteCard";
import type { Flashcard, QuizQuestion, Note } from "@/lib/gemini";

type Tab = "flashcards" | "quiz" | "notes";

export default function Home() {
  const [apiKey, setApiKey] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>("flashcards");
  const [saveApiKey, setSaveApiKey] = useState<boolean>(false);

  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);

  // Load API key from localStorage on mount
  useEffect(() => {
    const savedKey = localStorage.getItem("gemini_api_key");
    if (savedKey) setApiKey(savedKey);
  }, []);

  const handleApiKeyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newKey = e.target.value;
    setApiKey(newKey);

    if (saveApiKey) {
      localStorage.setItem("gemini_api_key", newKey);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type !== "application/pdf") {
        setError("Please upload a PDF file.");
        return;
      }
      setFile(selectedFile);
      setError(null);
      setFlashcards([]);
      setQuizQuestions([]);
      setNotes([]);
    }
  };

  const handleClearApiKey = () => {
    setApiKey("");
    setSaveApiKey(false);
    localStorage.removeItem("gemini_api_key");
  };

  const generate = async (type: Tab) => {
    if (!file) return;
    if (!apiKey) {
      setError("Please enter your Gemini API Key first.");
      return;
    }

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("type", type);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        body: formData,
        headers: {
          "x-api-key": apiKey,
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Generation failed");
      }

      if (type === "flashcards") setFlashcards(result.data);
      else if (type === "quiz") setQuizQuestions(result.data);
      else if (type === "notes") setNotes(result.data);

      setActiveTab(type);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "An unexpected error occurred";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const hasResults =
    flashcards.length > 0 || quizQuestions.length > 0 || notes.length > 0;

  return (
    <div className="min-h-screen bg-zinc-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-black text-zinc-900 tracking-tight mb-4">
            Study<span className="text-blue-600">AI</span>
          </h1>
          <p className="text-xl text-zinc-600 max-w-2xl mx-auto">
            Transform your PDFs into interactive study materials using your own
            AI.
          </p>
        </div>

        {/* API Key Input Section */}
        <div className="max-w-xl mx-auto mb-12 bg-white rounded-2xl border border-zinc-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-bold text-zinc-700 uppercase tracking-wider">
              Gemini API Key
            </label>
            <a
              href="https://aistudio.google.com/app/apikey"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-blue-600 hover:underline flex items-center"
            >
              Get your key here
              <svg
                className="w-3 h-3 ml-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          </div>
          <input
            type="password"
            value={apiKey}
            onChange={handleApiKeyChange}
            placeholder="Paste your API key (starts with AIza...)"
            className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none font-mono text-sm text-zinc-900 placeholder:text-zinc-400"
          />
          <div className="flex flex-row items-center justify-between gap-2">
          <label
            className="flex items-center gap-2 text-[10px] text-zinc-400 mt-2 ml-2"
            htmlFor="save-api-key"
          >
            <input
              id="save-api-key"
              type="checkbox"
              checked={saveApiKey}
              onChange={(e) => setSaveApiKey(e.target.checked)}
            />{" "}
            Save API key (saved locally in your browser)
          </label>
          <button
            className="mt-2 text-[10px] text-blue-600 hover:text-blue-800 hover:underline font-medium"
            onClick={handleClearApiKey}
          >
            Clear API key (removes the API key from your browser)
          </button>
          </div>
          <p className="mt-2 text-[10px] text-zinc-400">
            Your key is stored locally in your browser and never sent to our
            servers except for AI generation.
          </p>
        </div>

        {!hasResults && !loading && (
          <div className="bg-white rounded-3xl shadow-xl border border-zinc-200 p-12 mb-12 animate-in fade-in zoom-in duration-500">
            <div className="max-w-lg mx-auto text-center">
              <div className="mb-8 flex justify-center">
                <div className="w-20 h-20 bg-blue-50 rounded-2xl flex items-center justify-center">
                  <svg
                    className="w-10 h-10 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-zinc-900 mb-2">
                Upload your material
              </h2>
              <p className="text-zinc-500 mb-8">
                Select a PDF textbook or article to get started.
              </p>

              <div className="relative group">
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                <div
                  className={`py-12 px-6 border-2 border-dashed rounded-2xl transition-all ${file ? "border-blue-400 bg-blue-50" : "border-zinc-200 group-hover:border-zinc-300 bg-zinc-50 group-hover:bg-zinc-100"}`}
                >
                  <span className="text-lg font-semibold text-zinc-700">
                    {file ? file.name : "Choose PDF file"}
                  </span>
                  <p className="text-sm text-zinc-400 mt-1">PDF up to 5MB</p>
                </div>
              </div>

              {file && (
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <button
                    onClick={() => generate("flashcards")}
                    className="p-4 bg-white border border-zinc-200 rounded-xl font-bold text-zinc-700 hover:border-blue-500 hover:text-blue-600 transition-all"
                  >
                    Flashcards
                  </button>
                  <button
                    onClick={() => generate("quiz")}
                    className="p-4 bg-white border border-zinc-200 rounded-xl font-bold text-zinc-700 hover:border-blue-500 hover:text-blue-600 transition-all"
                  >
                    Quiz
                  </button>
                  <button
                    onClick={() => generate("notes")}
                    className="p-4 bg-white border border-zinc-200 rounded-xl font-bold text-zinc-700 hover:border-blue-500 hover:text-blue-600 transition-all"
                  >
                    Notes
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-24 space-y-6">
            <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
            <p className="text-xl font-bold text-zinc-900">
              AI is analyzing your PDF...
            </p>
            <p className="text-zinc-500">
              This usually takes about 10-15 seconds.
            </p>
          </div>
        )}

        {error && (
          <div className="mb-12 p-6 bg-red-50 border border-red-200 rounded-2xl flex items-center">
            <svg
              className="w-6 h-6 text-red-500 mr-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-red-700 font-medium">{error}</p>
          </div>
        )}

        {hasResults && !loading && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
            {/* Nav Tabs */}
            <div className="flex flex-wrap gap-2 p-1 bg-zinc-200/50 rounded-2xl w-fit mx-auto backdrop-blur-sm">
              {[
                {
                  id: "flashcards",
                  label: "Flashcards",
                  count: flashcards.length,
                },
                { id: "quiz", label: "Quiz", count: quizQuestions.length },
                { id: "notes", label: "Notes", count: notes.length },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() =>
                    tab.count > 0
                      ? setActiveTab(tab.id as Tab)
                      : generate(tab.id as Tab)
                  }
                  className={`px-6 py-3 rounded-xl font-bold transition-all ${
                    activeTab === tab.id
                      ? "bg-white text-zinc-900 shadow-sm"
                      : "text-zinc-500 hover:text-zinc-700"
                  }`}
                >
                  {tab.label}{" "}
                  {tab.count > 0 && (
                    <span className="ml-2 text-xs opacity-50">{tab.count}</span>
                  )}
                  {tab.count === 0 && (
                    <span className="ml-2 text-[10px] bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded-full uppercase">
                      Generate
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Content Area */}
            <div className="mt-12">
              {activeTab === "flashcards" && flashcards.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {flashcards.map((card, idx) => (
                    <FlashcardComponent key={idx} {...card} />
                  ))}
                </div>
              )}

              {activeTab === "quiz" && quizQuestions.length > 0 && (
                <div className="max-w-2xl mx-auto">
                  <Quiz questions={quizQuestions} />
                </div>
              )}

              {activeTab === "notes" && notes.length > 0 && (
                <div className="grid grid-cols-1 gap-8">
                  {notes.map((note, idx) => (
                    <NoteCard key={idx} {...note} />
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-center pt-12">
              <button
                onClick={() => window.location.reload()}
                className="text-zinc-400 hover:text-zinc-600 font-medium flex items-center transition-colors"
              >
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                Upload a different file
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
