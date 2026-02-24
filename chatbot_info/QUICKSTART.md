# Quick Start Guide for Avabot

## 🎯 Getting Started (5 minutes)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Set Up API Key
1. Get your OpenAI API key from https://platform.openai.com/api-keys
2. Create `.env.local` in the project root
3. Add: `OPENAI_API_KEY=sk-your-key-here`

### Step 3: Run Locally
```bash
npm run dev
```
Open http://localhost:3000 in your browser

### Step 4: Deploy to Vercel (Optional)
```bash
npm i -g vercel
vercel
```
Follow prompts and add `OPENAI_API_KEY` in Vercel dashboard

## 💬 Chat with Avabot

Ask questions about:
- **B2B SaaS SEO** - GEO, AEO, LLM optimization
- **AI Engineering** - GenAI, Prompt Engineering, RAG
- **Geospatial Analysis** - Remote Sensing, GIS, NDVI
- **Web Development** - React, Next.js, JavaScript
- **Professional Background** - Experience, achievements, clients
- **Personal Values** - Career goals, philosophy, interests

## 🔑 Adding More Knowledge

Edit `lib/rag.js` to add more knowledge chunks in the format:
```javascript
{
  id: 'unique_id',
  text: 'Your knowledge here...',
  category: 'category_name',
}
```

## 📊 How RAG Works

1. User asks a question
2. System finds similar knowledge chunks
3. Relevant context is injected into the AI prompt
4. AI responds with contextual knowledge

## ⚙️ API Endpoints

- `POST /api/chat` - Stream chat responses
- `POST /api/embeddings` - Generate embeddings for text

## 🐛 Troubleshooting

**"OPENAI_API_KEY not found"**
- Confirm `.env.local` is created
- Verify API key is correct
- Restart dev server

**"No relevant context found"**
- Chat still works, just without specific context
- Add more knowledge chunks in `lib/rag.js`

**Slow responses**
- OpenAI API latency varies
- Model used: gpt-4o-mini for speed

## 📚 Learn More

- [Next.js Docs](https://nextjs.org/docs)
- [OpenAI API](https://platform.openai.com/docs)
- [Vercel Docs](https://vercel.com/docs)
- [Tailwind CSS](https://tailwindcss.com)

---

**Enjoy your personal AI assistant!** 🚀
