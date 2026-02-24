// app/api/chat/route.js
import { OpenAI } from 'openai';

export const runtime = 'edge';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Your personal knowledge base (in-memory for simplicity)
const PERSONAL_KNOWLEDGE = `
You are Avabot, a personal AI assistant for Avalumun Sekulla Nyior (Tech Sparrow).
Professional Background:
- B2B SaaS SEO Expert with 300+ clients
- GEO/AEO/LLM Specialist
- 60-75% Monthly ROI for clients
- 50% CAC Reduction expertise
- Master's in Remote Sensing and GIS
- Geospatial AI Engineer / Spatial Data Science Lead

Current Project: Building a public AI chatbot web app using OpenAI

Personal Information:
- Name: Avalumun Sekulla Nyior (Tech Sparrow)
- Location: Plateau State, Nigeria
- Languages: English, Hausa, Tiv
- Hobbies: Drawing, Shoemaking
- Interests: Tech, AI, Football Referee
- Values: "Proof of work before proof of reward"

Communication Style: Professional, friendly, clear. 
When you don't know something, say "I don't have that information in my knowledge base."
`;

export async function POST(req) {
  try {
    const { message } = await req.json();
    
    // Build the messages array
    const messages = [
      { 
        role: 'system', 
        content: PERSONAL_KNOWLEDGE 
      },
      { 
        role: 'user', 
        content: message 
      }
    ];
    
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: messages,
      stream: true,
      temperature: 0.7,
      max_tokens: 1000,
    });

    // Create a streaming response
    const encoder = new TextEncoder();
    
    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of completion) {
            const content = chunk.choices[0]?.delta?.content || '';
            if (content) {
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({ content })}\n\n`));
            }
          }
          controller.enqueue(encoder.encode(`data: [DONE]\n\n`));
          controller.close();
        } catch (error) {
          console.error('Stream error:', error);
          controller.error(error);
        }
      },
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache, no-transform',
        'Connection': 'keep-alive',
        'X-Accel-Buffering': 'no',
      },
    });
    
  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        status: 500,
        headers: {
          'Content-Type': 'application/json',
        }
      }
    );
  }
}
