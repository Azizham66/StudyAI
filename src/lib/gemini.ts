import { GoogleGenerativeAI, SchemaType, ResponseSchema } from "@google/generative-ai";
import { z } from "zod";

// Flashcards
export const FlashcardSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

// Quiz
export const QuizQuestionSchema = z.object({
  question: z.string(),
  options: z.array(z.string()).length(4),
  correctAnswer: z.string(),
  explanation: z.string(),
});

// Notes/Summary
export const NoteSchema = z.object({
  title: z.string(),
  content: z.string(),
});

export type Flashcard = z.infer<typeof FlashcardSchema>;
export type QuizQuestion = z.infer<typeof QuizQuestionSchema>;
export type Note = z.infer<typeof NoteSchema>;

async function getModel(apiKey: string, schema: ResponseSchema) {
  const genAI = new GoogleGenerativeAI(apiKey);
  return genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: schema,
    },
  });
}

export async function generateFlashcards(text: string, apiKey: string): Promise<Flashcard[]> {
  const model = await getModel(apiKey, {
    type: SchemaType.OBJECT,
    properties: {
      flashcards: {
        type: SchemaType.ARRAY,
        items: {
          type: SchemaType.OBJECT,
          properties: {
            question: { type: SchemaType.STRING },
            answer: { type: SchemaType.STRING },
          },
          required: ["question", "answer"],
        },
      },
    },
    required: ["flashcards"],
  });

  const prompt = `
    You are an expert educator. Generate 5 to 10 educational flashcards from the provided text.
    
    Quality Rules:
    - Questions must test deep conceptual understanding, not just rote memorization.
    - Answers must be concise, accurate, and highly educational.
    - DO NOT copy sentences directly from the source text.
    - Rewrite information in a friendly, "explainer" tone suitable for a student.
    - If the text is insufficient, return an empty list.

    Text: ${text}
  `;
  const result = await model.generateContent(prompt);
  const responseText = result.response.text();
  return JSON.parse(responseText).flashcards;
}

export async function generateQuiz(text: string, apiKey: string): Promise<QuizQuestion[]> {
  const model = await getModel(apiKey, {
    type: SchemaType.OBJECT,
    properties: {
      quiz: {
        type: SchemaType.ARRAY,
        items: {
          type: SchemaType.OBJECT,
          properties: {
            question: { type: SchemaType.STRING },
            options: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
            correctAnswer: { type: SchemaType.STRING },
            explanation: { type: SchemaType.STRING },
          },
          required: ["question", "options", "correctAnswer", "explanation"],
        },
      },
    },
    required: ["quiz"],
  });

  const prompt = `
    You are an expert examiner. Generate a 5-question multiple choice quiz from the provided text.
    
    Quality Rules:
    - Each question must have exactly 4 plausible options.
    - Include a "correctAnswer" which is one of the options.
    - Provide a detailed "explanation" for WHY that answer is correct and why other concepts might be confusing.
    - Target the most important learning objectives in the text.
    - Use clear, professional, yet accessible language.

    Text: ${text}
  `;
  const result = await model.generateContent(prompt);
  const responseText = result.response.text();
  return JSON.parse(responseText).quiz;
}

export async function generateNotes(text: string, apiKey: string): Promise<Note[]> {
  const model = await getModel(apiKey, {
    type: SchemaType.OBJECT,
    properties: {
      notes: {
        type: SchemaType.ARRAY,
        items: {
          type: SchemaType.OBJECT,
          properties: {
            title: { type: SchemaType.STRING },
            content: { type: SchemaType.STRING },
            },
          required: ["title", "content"],
        },
      },
    },
    required: ["notes"],
  });

  const prompt = `
    You are a professional study assistant. Generate structured study notes or summary cards from the provided text.
    
    Quality Rules:
    - Break the content into 3-5 key logical topics or modules.
    - Each "content" section should be a concise summary of that specific topic.
    - Use bullet points or short paragraphs for readability.
    - Highlight relationships between different concepts mentioned in the text.
    - Make the notes practical and easy to review before an exam.

    Text: ${text}
  `;
  const result = await model.generateContent(prompt);
  const responseText = result.response.text();
  return JSON.parse(responseText).notes;
}
