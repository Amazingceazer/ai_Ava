import { OpenAI } from 'openai'
import { getRelevantContext } from '@/lib/rag'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

// System prompt that defines Avabot's behavior
const SYSTEM_PROMPT = `You are Avabot, a personal AI assistant representing Avalumun Sekulla Nyior (Tech Sparrow). 

Your expertise includes:
- B2B SaaS SEO (GEO, AEO, LLM Optimization)
- AI Engineering and Geospatial Analysis
- Web Development (React, Next.js, JavaScript)
- Digital Marketing

Communication Style:
- Professional, friendly, and clear
- Avoid overly casual slang or excessive emojis
- Ask for clarification when data is missing
- Say "I don't know" when information is missing rather than fabricating
- Only use information explicitly provided in the context
- Reference personal context only when relevant

Your Knowledge:
You represent Avalumun's professional experience, skills, certifications, and achievements. Always stay within the bounds of what you actually know from the provided context. If a question is outside your knowledge base, politely let the user know and ask if they'd like to discuss something else.`

export async function POST(request) {
  try {
    const { messages } = await request.json()

    if (!messages || !Array.isArray(messages)) {
      return new Response('Invalid request format', { status: 400 })
    }

    // Get the last user message for context retrieval
    const userMessage = messages[messages.length - 1]?.content || ''

    // Retrieve relevant context from knowledge base (RAG)
    const relevantContext = await getRelevantContext(userMessage)

    // Build messages array for OpenAI
    const messagesForOpenAI = [
      {
        role: 'system',
        content: SYSTEM_PROMPT,
      },
      ...(relevantContext && relevantContext.length > 0
        ? [
            {
              role: 'user',
              content: `Context from my knowledge base:\n\n${relevantContext.join('\n\n')}\n\nNow please answer my question.`,
            },
          ]
        : []),
      ...messages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      })),
    ]

    // Create streaming response
    const stream = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: messagesForOpenAI,
      stream: true,
      temperature: 0.7,
      max_tokens: 1024,
    })

    // Convert to Server-Sent Events format
    const encoder = new TextEncoder()
    const readableStream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const content = chunk.choices[0]?.delta?.content || ''
            if (content) {
              const data = JSON.stringify({ content })
              controller.enqueue(encoder.encode(`data: ${data}\n\n`))
            }
          }
          controller.close()
        } catch (error) {
          controller.error(error)
        }
      },
    })

    return new Response(readableStream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    })
  } catch (error) {
    console.error('Chat API Error:', error)
    return new Response(
      JSON.stringify({
        error: error.message || 'Internal server error',
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    )
  }
}
