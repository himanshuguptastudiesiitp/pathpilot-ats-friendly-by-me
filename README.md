# AI Career Coach

AI Career Coach is a Next.js app for career planning workflows. It uses Clerk for authentication, Supabase for user storage, and a dashboard with resume analysis, roadmap, chatbot, cold email, users, and settings pages.

## Tech Stack

- Next.js 16 App Router
- React 19
- Tailwind CSS 4
- Clerk authentication
- Supabase admin client
- shadcn/ui-style Radix components

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Environment

Create `.env` from `.env.example` and fill in:

```bash
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
OPENAI_API_KEY=
OPENAI_MODEL=gpt-5.4-mini
GOOGLE_AI_API_KEY=
GOOGLE_AI_MODEL=gemini-2.5-flash
ADMIN_EMAILS=
```

`ADMIN_EMAILS` is optional. Add comma-separated email addresses for users who can view all rows from `/api/users`. Signed-in non-admin users only receive their own row.

## Database Setup

Run [supabase-schema.sql](./supabase-schema.sql) in the Supabase SQL editor. It creates tables for:

- users
- resume analyses
- career roadmaps
- chat messages
- cold email drafts

The app uses the Supabase service role key only on server-side API routes.

## AI Backend

Set `GOOGLE_AI_API_KEY` to enable real Gemini AI generation for chatbot replies, resume analysis, roadmaps, and cold emails. `GOOGLE_AI_MODEL` defaults to `gemini-2.5-flash`. OpenAI keys are still supported as a secondary fallback. If no AI key is present or the API call fails, the app falls back to local demo generation so the college presentation still works.

## Scripts

```bash
npm run dev
npm run build
npm run start
```

Use `npm.cmd` on Windows PowerShell if script execution policy blocks `npm`.
