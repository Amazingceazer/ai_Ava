# Avabot - Personal AI Assistant

Avabot is a fast, simple, public AI chatbot powered by OpenAI and built with Next.js, React, and Tailwind CSS. It uses Retrieval-Augmented Generation (RAG) to answer questions based on personal knowledge and expertise.

## 🚀 Features

- **AI-Powered Chat** - Natural conversations powered by OpenAI's GPT-4
- **RAG-Based Knowledge** - Intelligent context retrieval from personal knowledge base
- **Real-time Streaming** - Smooth streaming responses for better UX
- **No Database** - Simple, serverless architecture with no backend complexity
- **Public & Open** - No authentication required, publicly accessible
- **Edge-First** - Deployed on Vercel Edge Runtime for global low-latency

## 📋 Tech Stack

- **Frontend**: Next.js 14, React 18, Tailwind CSS
- **AI**: OpenAI API (Embeddings + Chat Completions)
- **Hosting**: Vercel (Edge Runtime)
- **Runtime**: JavaScript/Node.js

## 🛠️ Installation

### Prerequisites

- Node.js 18+
- npm or yarn
- OpenAI API key

### Setup Steps

1. **Clone the repository**
```bash
cd /home/user/vibe_coding/ai_Ava/chatbot_info
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
Create a `.env.local` file:
```bash
cp .env.local.example .env.local
```

Then add your OpenAI API key:
```
OPENAI_API_KEY=sk-your-api-key-here
```

4. **Run the development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📚 How It Works

### Knowledge Base
The chatbot is trained on personal knowledge from `avabot_personal_knowledge_draft.md`, including:
- B2B SaaS SEO expertise and achievements
- AI Engineering and Geospatial Analysis skills
- Professional background and certifications
- Work style and communication preferences
- Personal values and career goals

### RAG Pipeline
1. **User Query** → Convert to embedding using OpenAI Embeddings API
2. **Similarity Search** → Find relevant knowledge chunks using cosine similarity
3. **Context Injection** → Include relevant chunks in system prompt
4. **AI Response** → Stream response from OpenAI with contextual knowledge

### Architecture
```
User Input
    ↓
Generate Query Embedding
    ↓
Search Knowledge Base
    ↓
Retrieve Top Chunks
    ↓
Inject into System Prompt
    ↓
Stream from OpenAI API
    ↓
Display in Chat UI
```

## 🚀 Deployment

### Deploy to Vercel

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/avabot.git
git push -u origin main
```

2. **Deploy with Vercel**
```bash
npm i -g vercel
vercel
```

3. **Add environment variables**
   - Go to Vercel Dashboard
   - Project Settings → Environment Variables
   - Add `OPENAI_API_KEY`

4. **Deploy**
```bash
vercel --prod
```

## 📁 Project Structure

```
.
├── app/
│   ├── api/
│   │   ├── chat/route.js          # Chat streaming endpoint
│   │   └── embeddings/route.js    # Embeddings endpoint
│   ├── layout.js                  # Root layout
│   ├── page.js                    # Home page with chat
│   └── globals.css                # Global styles
├── components/
│   └── ChatInterface.js           # Chat UI component
├── lib/
│   └── rag.js                     # RAG pipeline & knowledge base
├── package.json
├── tailwind.config.js
├── next.config.js
└── README.md
```

## 🎨 Customization

### Modify the Knowledge Base
Edit `lib/rag.js` and update the `KNOWLEDGE_BASE_CHUNKS` array to add or modify personal knowledge.

### Update System Prompt
Edit `app/api/chat/route.js` and modify the `SYSTEM_PROMPT` variable to change Avabot's behavior.

### Styling
The UI uses Tailwind CSS. Modify `app/globals.css` and `tailwind.config.js` to customize the appearance.

## 🔒 Security

- API key is stored server-side in environment variables
- All OpenAI calls are made from the server, never from the browser
- Rate limiting should be implemented for production use

## 📝 License

This project is personal & proprietary to Avalumun Sekulla Nyior (Tech Sparrow).

## 🤝 Support

For questions or improvements, reach out to the creator.

---

**Built with ❤️ by Tech Sparrow**
