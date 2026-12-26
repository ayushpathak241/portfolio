import { google } from "@ai-sdk/google";
import { handleChat } from "@/lib/chat";

export const maxDuration = 30;

export function POST(req: Request) {
  const model = process.env.GOOGLE_GENERATIVE_AI_API_KEY ? google(process.env.GEMINI_MODEL || "gemini-3.5-flash-lite") : null;
  return handleChat(req, model);
}
