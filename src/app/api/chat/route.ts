import { streamText } from "ai";
import { openai } from "@ai-sdk/openai";
import { TEACHER_SYSTEM_PROMPT } from "@/lib/prompts";

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: openai("gpt-4o"),
    system: TEACHER_SYSTEM_PROMPT,
    messages,
  });

  return result.toUIMessageStreamResponse();
}
