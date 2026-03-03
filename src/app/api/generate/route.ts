import { NextRequest, NextResponse } from "next/server";
import pdf from "pdf-parse-fork";
import { generateFlashcards, generateQuiz, generateNotes } from "@/lib/gemini";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export async function POST(req: NextRequest) {
  try {
    const apiKey = req.headers.get("x-api-key");
    
    if (!apiKey) {
      return NextResponse.json({ error: "Gemini API Key is required" }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const type = formData.get("type") as string || "flashcards";

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    if (file.type !== "application/pdf") {
      return NextResponse.json({ error: "Only PDF files are allowed" }, { status: 400 });
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: "File size exceeds 5MB limit" }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    let pdfData;
    try {
      pdfData = await pdf(buffer);
    } catch (e) {
      console.error("PDF extraction error:", e);
      return NextResponse.json({ error: "Failed to extract text from PDF" }, { status: 500 });
    }

    const extractedText = pdfData.text.trim();

    if (!extractedText || extractedText.length < 50) {
      return NextResponse.json({ error: "Not enough content extracted from PDF" }, { status: 400 });
    }

    let result;
    if (type === "quiz") {
      result = await generateQuiz(extractedText, apiKey);
    } else if (type === "notes") {
      result = await generateNotes(extractedText, apiKey);
    } else {
      result = await generateFlashcards(extractedText, apiKey);
    }

    return NextResponse.json({ data: result });
  } catch (error: unknown) {
    console.error("API error:", error);
    const message = error instanceof Error ? error.message : "Something went wrong";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
