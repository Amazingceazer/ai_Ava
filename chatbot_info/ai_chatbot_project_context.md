# AI Chatbot Web App --- Project Context & Technical Blueprint

## 1. Purpose

Build a **simple, blazing-fast, public AI chatbot web app** that: -
Chats naturally with users - Answers questions - Uses *your own uploaded
data* as its knowledge base - Has **no users, no auth, no database, no
traditional backend** - Is easy to maintain and future-proof

This document is meant to be passed directly to an **AI coding agent**
as full project context.

------------------------------------------------------------------------

## 2. Core Principles

-   Simplicity over complexity
-   JavaScript-first ecosystem
-   Edge-first performance
-   Use OpenAI's **most up-to-date APIs and best practices**
-   Avoid fine-tuning unless absolutely necessary

------------------------------------------------------------------------

## 3. Tech Stack (Locked In)

### Frontend / Framework

-   **Next.js (App Router)**
    -   JavaScript
    -   Supports streaming
    -   Edge-compatible
    -   Industry standard

### UI

-   **React**
-   **Tailwind CSS**

### Hosting

-   **Vercel (Edge Runtime)**
    -   Global low-latency
    -   Zero-config deploy
    -   Native Next.js support
    -   Excellent streaming behavior

### AI Provider

-   **OpenAI API**

------------------------------------------------------------------------

## 4. OpenAI API Usage (Exact Endpoints)

### Chat & Streaming

-   **Endpoint:** `POST /v1/responses`
-   **Purpose:**
    -   Handles chat completions
    -   Supports streaming responses
    -   Unified API (replaces older chat/completions APIs)

### Embeddings

-   **Endpoint:** `POST /v1/embeddings`
-   **Purpose:**
    -   Convert text chunks into vector embeddings for retrieval

### File Uploads

-   **Endpoint:** `POST /v1/files`
-   **Purpose:**
    -   Upload source documents (PDF, TXT, MD, etc.)
    -   Used during ingestion, not directly during chat

------------------------------------------------------------------------

## 5. "Training" Strategy (Important)

❌ **No fine-tuning**

✅ **Retrieval-Augmented Generation (RAG)**

The model is NOT retrained. Instead, relevant knowledge is injected into
the prompt at runtime.

Benefits: - Cheaper - Faster - Easier to update - Safer and more
controllable - Recommended by OpenAI for this use case

------------------------------------------------------------------------

## 6. Data Ingestion Flow (Locked In Design)

### Step 1: Upload Files

-   Accept documents such as:
    -   `.pdf`
    -   `.txt`
    -   `.md`
-   Upload via OpenAI Files API or local preprocessing

### Step 2: Chunk the Content

-   Split documents into small chunks (e.g. 300--800 tokens)
-   Preserve semantic meaning

### Step 3: Generate Embeddings

-   Send each chunk to:
    -   `POST /v1/embeddings`
-   Store:
    -   Chunk text
    -   Embedding vector
    -   Source metadata

### Step 4: Store Vectors

**Preferred (Simple):** - OpenAI-hosted vector storage (if available)

**Alternative:** - Lightweight external vector DB (Pinecone / Supabase
Vector)

------------------------------------------------------------------------

## 7. Chat-Time Retrieval Flow

1.  User sends a message
2.  Generate embedding for the user query
3.  Perform similarity search against stored vectors
4.  Select top relevant chunks
5.  Inject chunks into the prompt as context
6.  Call `POST /v1/responses` with streaming enabled
7.  Stream response back to UI

------------------------------------------------------------------------

## 8. Prompt Architecture (Clean & Simple)

### System Prompt (Static)

Defines behavior and boundaries.

Example responsibilities: - Tone and personality - Scope of knowledge -
How to use provided context - What to do when data is missing

------------------------------------------------------------------------

### Developer Prompt (Dynamic)

Injected per request.

Contains: - Retrieved document chunks - Instructions to rely ONLY on
provided context when relevant

------------------------------------------------------------------------

### User Prompt

-   Raw user message
-   No modification

------------------------------------------------------------------------

### Prompt Structure (Conceptual)

SYSTEM: You are a helpful AI assistant trained on provided context.

DEVELOPER: Here is relevant context from the knowledge base:
`<insert retrieved chunks>`{=html}

USER: `<user message>`{=html}

------------------------------------------------------------------------

## 9. App Structure

-   Single home page
-   Chat UI
-   In-memory conversation state
-   One Edge function to:
    -   Call OpenAI
    -   Handle streaming
    -   Inject retrieved context

No: - Login - Users - Database - Server infrastructure

------------------------------------------------------------------------

## 10. Security Notes

-   OpenAI API key must NEVER be exposed to the browser
-   Calls must be routed through Edge/server functions
-   Rate limiting recommended (even if basic)

------------------------------------------------------------------------

## 11. Mental Model

This app is: \> A fast chat UI + OpenAI Responses API + smart context
injection

Not: \> A fully trained custom model

------------------------------------------------------------------------

## 12. Goals for the Coding Agent

-   Keep architecture minimal
-   Prefer edge functions
-   Use streaming responses
-   Follow OpenAI API best practices
-   Avoid unnecessary abstractions

------------------------------------------------------------------------

**End of context document**
