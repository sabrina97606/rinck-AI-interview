import { createOpenAI } from "@ai-sdk/openai"
import { streamText } from "ai"

// Create a custom provider instance for DeepSeek
const deepseek = createOpenAI({
  baseURL: "https://api.deepseek.com/v1",
  apiKey: process.env.DEEPSEEK_API_KEY || "",
})

// Allow streaming responses up to 30 seconds
export const maxDuration = 30

export async function POST(req: Request) {
  const { messages, systemPrompt } = await req.json()

  // Use DeepSeek Chat model (deepseek-chat)
  const result = streamText({
    model: deepseek("deepseek-chat"),
    system: systemPrompt || "You are a helpful AI assistant.",
    messages,
  })

  return result.toTextStreamResponse()
}
