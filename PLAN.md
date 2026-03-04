# AI Document Summarizer & Teacher - Implementation Plan

## Tech Stack
- **Next.js 15** (App Router) + **TypeScript** + **Tailwind CSS v4**
- **Vercel AI SDK** (`ai`, `@ai-sdk/openai`, `@ai-sdk/react`) for OpenAI streaming
- **pdf-parse** for PDF text extraction
- **react-dropzone** for drag-and-drop uploads
- **react-markdown** for rendering AI responses

## Pages
1. `/signin` — University-themed sign-in page (UI only, non-functional)
2. `/chat` — Main dark-themed AI chat interface with sidebar, PDF upload, and streaming chat

## Implementation Steps

### Phase 1: Project Setup
1. Scaffold Next.js project with TypeScript + Tailwind
2. Install dependencies (ai, @ai-sdk/openai, @ai-sdk/react, pdf-parse, react-dropzone, react-markdown)
3. Configure theme tokens in globals.css (dark palette with green accents)
4. Create shared types and reusable UI components (Button, Input, MarkdownRenderer)

### Phase 2: Sign-In Page
5. Build SignInForm component (gradient background, card layout, email/password fields, green Sign In button)
6. Create `/signin` route

### Phase 3: Backend API
7. PDF text extraction utility (`lib/pdf.ts`)
8. `POST /api/upload` — accepts PDF, extracts text, returns JSON
9. System prompts for teaching persona (`lib/prompts.ts`)
10. `POST /api/chat` — streaming chat with OpenAI via Vercel AI SDK

### Phase 4: Main Chat UI
11. Sidebar components (logo, New Chat button, chat history, user profile)
12. DocumentUpload component (drag-and-drop zone)
13. Chat components (MessageBubble, ChatMessages, ChatInput, ChatHeader)
14. Custom `useChatSession` hook (wraps useChat + document upload flow)
15. Assemble chat page and layout
16. Root redirect to /signin

## Key Architecture
- PDF text is injected as the first user message in the chat
- OpenAI streams responses via Vercel AI SDK's `streamText` + `useChat`
- Dark theme uses CSS custom properties via Tailwind v4's `@theme` directive
- Chat history is in-memory (no database needed for MVP)
