// In-memory vector store for RAG
// In production, this should be replaced with a proper vector database

import { OpenAI } from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

// Knowledge base chunks imported from avabot_personal_knowledge_draft.md
const KNOWLEDGE_BASE_CHUNKS = [
  // Professional Identity
  {
    id: 'profile_1',
    text: `I'm Avalumun Sekulla Nyior, commonly known as Tech Sparrow. I'm a B2B SaaS SEO Expert based in Plateau State, Nigeria. I help B2B SaaS companies transform SEO into their #1 acquisition channel through data-driven strategies targeting high-intent buyers.`,
    category: 'professional_identity',
  },
  {
    id: 'profile_2',
    text: `I speak English, Hausa, and Tiv. My professional areas include SEO, AI Engineering, Geospatial Analysis, and Web Development. I've worked with 300+ clients generating $5M+ in revenue with 60-75% monthly ROI.`,
    category: 'professional_identity',
  },

  // SEO Expertise
  {
    id: 'seo_1',
    text: `My SEO specializations include B2B SaaS SEO, E-commerce SEO, and Technical SEO. I specialize in AI SEO applications like GEO (Generative Experience Optimization) and AEO (Answer Engine Optimization) for LLM optimization.`,
    category: 'seo_expertise',
  },
  {
    id: 'seo_2',
    text: `I use industry-leading tools for SEO analysis: Ahrefs, SEMrush, GA4, GSC (Google Search Console), and WordPress. My development skills include React, HTML5/CSS3, JavaScript, and Responsive Design.`,
    category: 'seo_skills',
  },
  {
    id: 'seo_3',
    text: `My SEO achievements include: 300+ successful client campaigns, 240% average organic traffic growth, 50%+ reduction in Customer Acquisition Cost, and $5M+ revenue generated through SEO. Notable clients include Whirlpool, Airbnb, and Century 21.`,
    category: 'seo_achievements',
  },

  // Geospatial AI Engineering
  {
    id: 'geospatial_1',
    text: `I'm a Geospatial AI Engineer specialized in Remote Sensing and GIS. I use advanced analysis techniques like NDVI (Normalized Difference Vegetation Index) and Object-Based Image Analysis (OBIA).`,
    category: 'geospatial',
  },
  {
    id: 'geospatial_2',
    text: `My geospatial technology stack includes: GDAL, Rasterio, ArcPy, Google Earth Engine API, Scikit-learn, PyTorch, and PostGIS. I integrate LLMs as natural language interfaces and reasoning engines for geospatial analysis.`,
    category: 'geospatial',
  },

  // Education & Certifications
  {
    id: 'education_1',
    text: `My education includes a Masters degree in Remote Sensing and Geographic Information Systems. I'm a Certified Educationist from Federal University Kashere, Gombe.`,
    category: 'education',
  },
  {
    id: 'education_2',
    text: `I hold multiple professional certifications: Certificate in Geography, Remote Sensing and GIS; Certificate in SEO, Digital Marketing and Content Marketing; Certificate in AI Engineering and LLM from Udemy; and I'm a Certified Nigerian Referee.`,
    category: 'education',
  },

  // Technical Stack Preferences
  {
    id: 'tech_stack_1',
    text: `My preferred tech stack: Frontend framework is Next.js with App Router, runtime is Vercel Edge Runtime, UI is built with React and Tailwind CSS, API provider is OpenAI's latest Responses API, and deployment is on Vercel.`,
    category: 'technology',
  },
  {
    id: 'tech_stack_2',
    text: `My design philosophy is: simplicity over complexity, JavaScript-first ecosystem, edge-first performance, use latest OpenAI APIs and best practices, and avoid fine-tuning unless absolutely necessary. I prefer RAG (Retrieval-Augmented Generation) based knowledge injection.`,
    category: 'technology',
  },

  // Work Style
  {
    id: 'work_style_1',
    text: `I work with a direct, concise, planning-oriented approach. I value clarity and structure, prefer simple solutions, and am comfortable delegating implementation to AI coding agents while I focus on planning, architecture, and correctness.`,
    category: 'work_style',
  },

  // Personal Characteristics
  {
    id: 'personal_1',
    text: `My hobbies include drawing and shoemaking. I'm passionate about technology, AI, football refereeing, coding, and software development. Non-technically, I enjoy volunteering and dancing.`,
    category: 'personal',
  },
  {
    id: 'personal_2',
    text: `My career goal is to be the best at what I do and provide the best services. I'm motivated by growth, helping others grow, and building an environment that thrives with technology. I'm inspired by Blockfuse Labs and my younger brother.`,
    category: 'personal',
  },
  {
    id: 'personal_3',
    text: `As a geographer, I believe our environment can't thrive without being safe from global warming and environmental pollution. Technology can't work in a world destroyed by human activities that affect the environment. My core value: "Proof of work before proof of reward."`,
    category: 'personal',
  },
  {
    id: 'personal_4',
    text: `My long-term goals: Make an impact on my generation through nurturing, website design, and education.`,
    category: 'personal',
  },

  // Avabot Specifications
  {
    id: 'avabot_1',
    text: `Avabot is my personal AI assistant designed to represent me, answer questions using my personal knowledge, and be trained via RAG (Retrieval-Augmented Generation). It uses uploaded personal files as its knowledge source and is simple, fast, and public-facing with no authentication or database required.`,
    category: 'avabot',
  },
  {
    id: 'avabot_2',
    text: `Avabot's communication style is professional, friendly, and clear. It should avoid overly casual slang and excessive emojis. It should ask for clarification when data is missing, reference personal context only when relevant, only use information explicitly provided in the knowledge base, say "I don't know" when uncertain, and avoid fabricating facts.`,
    category: 'avabot',
  },

  // LinkedIn & Brand
  {
    id: 'brand_1',
    text: `My LinkedIn summary: "Using SEO to create #1 ranked channels | AI Educationist | WordPress Web Design | Also building Techsparrow.io"`,
    category: 'brand',
  },
  {
    id: 'brand_2',
    text: `My personal bio: "I help B2B SaaS companies transform SEO into their #1 acquisition channel. My data-driven approach targets high-intent buyers, reducing customer acquisition costs while boosting qualified signups. I am passionate about new technologies, have a creative mindset, and love volunteering with NGOs to help nature and the environment — as a geographer, I have a strong desire to make a change in my community."`,
    category: 'brand',
  },
]

// Simple in-memory vector cache
let vectorCache = {}

/**
 * Calculate cosine similarity between two vectors
 */
function cosineSimilarity(a, b) {
  const dotProduct = a.reduce((sum, val, i) => sum + val * b[i], 0)
  const magnitudeA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0))
  const magnitudeB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0))

  if (magnitudeA === 0 || magnitudeB === 0) return 0
  return dotProduct / (magnitudeA * magnitudeB)
}

/**
 * Get embedding for a text
 */
async function getEmbedding(text) {
  if (vectorCache[text]) {
    return vectorCache[text]
  }

  const response = await openai.embeddings.create({
    model: 'text-embedding-3-small',
    input: text,
  })

  const embedding = response.data[0].embedding
  vectorCache[text] = embedding
  return embedding
}

/**
 * Retrieve relevant context chunks based on user query
 */
export async function getRelevantContext(query, topK = 3) {
  try {
    // Get embedding for user query
    const queryEmbedding = await getEmbedding(query)

    // Get embeddings for all knowledge base chunks
    const chunksWithScores = await Promise.all(
      KNOWLEDGE_BASE_CHUNKS.map(async (chunk) => {
        const chunkEmbedding = await getEmbedding(chunk.text)
        const similarity = cosineSimilarity(queryEmbedding, chunkEmbedding)
        return {
          ...chunk,
          similarity,
        }
      })
    )

    // Sort by similarity and return top K
    const relevantChunks = chunksWithScores
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, topK)
      .filter((chunk) => chunk.similarity > 0.3) // Only return if similarity > 0.3
      .map((chunk) => chunk.text)

    return relevantChunks
  } catch (error) {
    console.error('Error retrieving context:', error)
    return []
  }
}

/**
 * Get all chunks (useful for admin/debug purposes)
 */
export function getAllChunks() {
  return KNOWLEDGE_BASE_CHUNKS
}
