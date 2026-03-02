# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev        # Start dev server
pnpm build      # Production build
pnpm preview    # Preview production build
pnpm lint       # Run ESLint
```

Add shadcn/ui components:
```bash
pnpm shadcn add <component>
```

## Architecture

**CoSketch** is a real-time collaborative whiteboard app. The stack is React 19 + Vite + Tailwind CSS v4 + Supabase (database + Realtime).

### Routing

Routing is handled by `@tanstack/react-router`, configured in `src/app.jsx` with a flat route tree. Routes:
- `/` → `HomePage` — landing page with Create/Join Room CTAs
- `/whiteboard` → `WhiteboardPage` — canvas drawing UI (room ID passed via `?room=<id>` query param)
- `/requirements` → `RequirementsPage` — workshop guide with step-by-step prompts for building out features

### Supabase

The Supabase client is a singleton at `src/lib/supabase.js` (exported as `supabase`). It reads `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` from env. Configure these in `.env` (see `.env.example`).

The app uses two Supabase features:
- **Database**: `rooms` table storing room IDs
- **Realtime**: broadcast channels (keyed by room ID) for syncing strokes and canvas clear events; presence for tracking active users

### UI Components

UI components live in `src/components/ui/` and are sourced from shadcn/ui (style: `new-york`, no TypeScript). The `Button` component supports variants (`default`, `destructive`, `outline`, `secondary`, `ghost`, `link`) and sizes including `icon-sm`, `icon-xs`, `icon-lg`.

`src/lib/utils.js` exports `cn()` — a `clsx` + `tailwind-merge` helper used throughout components.

### Conventions

- Path alias `@/` resolves to `src/`
- JavaScript only (no TypeScript) — `*.jsx` for components, `*.js` for utilities
- React Compiler (`babel-plugin-react-compiler`) is enabled — manual `useMemo`/`useCallback` are generally not needed
- Tailwind CSS v4 is used via the `@tailwindcss/vite` plugin (no `tailwind.config.js`)
- Icons come from `lucide-react`
