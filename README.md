# CoSketch — Workshop Template

CoSketch is a workshop starter template for building a real-time collaborative whiteboard app using Claude. The UI shell is already in place — your job is to implement the features step by step with Claude's help.

## What you're building

A multiplayer whiteboard where users can create or join rooms, draw freehand on a shared canvas, and see each other's strokes in real time.

**Stack:** React 19 · Vite · Tailwind CSS v4 · Supabase (database + Realtime)

## Getting started

1. Clone the repo and install dependencies:
   ```bash
   pnpm install
   ```

2. Create a Supabase project at [supabase.com](https://supabase.com), then copy your credentials into `.env`:
   ```bash
   cp .env.example .env
   ```
   Fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`.

3. Start the dev server:
   ```bash
   pnpm dev
   ```

4. Open the app and navigate to **View workshop requirements** to see the full list of features to build, each with a ready-made Claude prompt.

## Workshop requirements

All implementation steps — including the Supabase database setup SQL and copy-paste Claude prompts — are available inside the running app at the `/requirements` page. Start there.
