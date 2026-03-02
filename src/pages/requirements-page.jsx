import { useState } from "react"
import { Link } from "@tanstack/react-router"
import { Button } from "@/components/ui/button"
import { ChevronLeft, Sparkles, Copy, Check, ChevronDown, ChevronRight, TriangleAlert } from "lucide-react"
import { cn } from "@/lib/utils"

const DB_SETUP_SQL = `-- Run this in your Supabase project: SQL Editor → New query

create table rooms (
  id text primary key,
  created_at timestamptz default now()
);

-- Allow all operations (no auth for the workshop)
alter table rooms enable row level security;

create policy "Allow all"
  on rooms for all
  using (true)
  with check (true);`

const STEPS = [
  {
    id: 1,
    title: "Create a Room",
    description: "Generate a unique room ID and persist it in Supabase so other users can join.",
    tech: ["Supabase", "UUID", "React state"],
    prompt: `I'm building a collaborative whiteboard app called CoSketch using React 19, Vite, Tailwind CSS v4, and Supabase.

First, create the database table by running this SQL in the Supabase SQL Editor:

create table rooms (
  id text primary key,
  created_at timestamptz default now()
);

alter table rooms enable row level security;

create policy "Allow all"
  on rooms for all
  using (true)
  with check (true);

Now implement the "Create Room" feature in src/pages/HomePage.jsx:
1. When the user clicks "Create Room", generate a unique room ID using crypto.randomUUID().
2. Insert a new row into the \`rooms\` table: { id }.
3. After the insert succeeds, navigate to /whiteboard?room=<roomId>.
4. Show a loading state on the button while the insert is in progress.
5. Show an error message if the insert fails.

The Supabase client is already configured at src/lib/supabase.js and exported as \`supabase\`.
The router is @tanstack/react-router — use the \`useNavigate\` hook for navigation.

Please update src/pages/HomePage.jsx with the full implementation.`,
  },
  {
    id: 2,
    title: "Join a Room",
    description: "Allow a user to enter an existing room ID, validate it exists in Supabase, then navigate to the whiteboard.",
    tech: ["Supabase", "React state", "Form handling"],
    prompt: `I'm building CoSketch — a collaborative whiteboard using React 19, Vite, Tailwind CSS v4, and Supabase.

I need to implement a "Join Room" feature. Here's what it should do:
1. When "Join Room" is clicked, show an inline input field where the user can type a room ID.
2. On submit, query Supabase: SELECT * FROM rooms WHERE id = <roomId>.
3. If the room exists, navigate to /whiteboard?room=<roomId>.
4. If the room does NOT exist, show an inline error: "Room not found. Check the ID and try again."
5. Show a loading state while the query is in progress.

The Supabase client is at src/lib/supabase.js (exported as \`supabase\`).
The router is @tanstack/react-router — use the \`useNavigate\` hook for navigation.

Please update src/pages/HomePage.jsx with the full implementation.`,
  },
  {
    id: 3,
    title: "Render a Canvas",
    description: "Add a real HTML5 canvas element to the whiteboard page. Users should be able to draw freehand with their mouse.",
    tech: ["HTML5 Canvas", "Mouse events", "useRef"],
    prompt: `I'm building CoSketch — a collaborative whiteboard using React 19, Vite, and Tailwind CSS v4.

I need to implement freehand drawing on an HTML5 canvas. Requirements:
1. Replace the canvas placeholder div in src/pages/WhiteboardPage.jsx with a real <canvas> element that fills the available space.
2. On mousedown, start drawing. On mousemove (while pressed), draw a line. On mouseup/mouseleave, stop drawing.
3. Use a React ref (useRef) to access the canvas element.
4. Draw with a default black stroke, width 3, round line caps.
5. Store the current drawing tool state (color, strokeWidth) in React state — the toolbar buttons should update these values.

Please update src/pages/WhiteboardPage.jsx with the full canvas drawing implementation.`,
  },
  {
    id: 4,
    title: "Sync Drawing in Real-Time",
    description: "Broadcast each stroke to other users in the same room using Supabase Realtime channels.",
    tech: ["Supabase Realtime", "Broadcast", "useEffect"],
    prompt: `I'm building CoSketch — a real-time collaborative whiteboard using React 19, Vite, Tailwind CSS v4, and Supabase.

I need to sync freehand drawing across clients using Supabase Realtime. Requirements:
1. When the local user draws a stroke, broadcast it to the Supabase channel for this room.
   Message payload: { type: 'stroke', points: [{x, y}], color, strokeWidth }
2. Subscribe to the same channel — when a remote stroke message arrives, replay it on the canvas.
3. Use the room ID from the URL query param (?room=<id>) as the channel name.
4. Subscribe in a useEffect on mount; unsubscribe on unmount.

The Supabase client is at src/lib/supabase.js (exported as \`supabase\`).
Use supabase.channel(roomId).on('broadcast', ...).subscribe().

Please update src/pages/WhiteboardPage.jsx with the real-time sync implementation.`,
  },
  {
    id: 5,
    title: "Show Active Users",
    description: "Track which users are currently in the room and display their count (or avatars) in the toolbar.",
    tech: ["Supabase Presence", "useEffect", "React state"],
    prompt: `I'm building CoSketch — a real-time collaborative whiteboard using React 19, Vite, Tailwind CSS v4, and Supabase.

I need to show active users in the room using Supabase Presence. Requirements:
1. When a user joins, track them in the Supabase channel using presence.track({ userId, joinedAt }).
2. Generate a random userId on mount (or use a stored one from sessionStorage).
3. Listen to presence state changes and update a local \`activeUsers\` state array.
4. Display the count in the existing "X online" badge in the toolbar.
5. Optionally show colored avatar initials for each user (use a deterministic color from userId).

The Supabase client is at src/lib/supabase.js (exported as \`supabase\`).

Please update src/pages/WhiteboardPage.jsx with the presence implementation.`,
  },
  {
    id: 6,
    title: "Add Toolbar Tools",
    description: "Wire up the toolbar: pen tool, eraser, color picker, and stroke width selector.",
    tech: ["React state", "Canvas API", "Tailwind CSS"],
    prompt: `I'm building CoSketch — a collaborative whiteboard using React 19, Vite, and Tailwind CSS v4.

I need to wire up the drawing toolbar. Requirements:
1. Pen tool: sets the canvas composite operation to 'source-over' and uses the selected color.
2. Eraser tool: sets composite operation to 'destination-out' with a larger stroke width.
3. Color picker: clicking a color swatch updates the active stroke color. Highlight the active color.
4. Stroke width: clicking a width option updates the stroke width. Highlight the active width.
5. The active tool (pen/eraser) should be visually highlighted in the toolbar.

All tool state should live in a single React state object: { tool: 'pen'|'eraser', color: string, strokeWidth: number }.

Please update src/pages/WhiteboardPage.jsx with the wired-up toolbar.`,
  },
  {
    id: 7,
    title: "Clear Canvas",
    description: "Add a Clear button that wipes the canvas locally and broadcasts a clear event to all participants.",
    tech: ["Canvas API", "Supabase Broadcast", "React"],
    prompt: `I'm building CoSketch — a real-time collaborative whiteboard using React 19, Vite, Tailwind CSS v4, and Supabase.

I need to implement a "Clear Canvas" feature. Requirements:
1. When the Trash icon button in the toolbar is clicked, clear the local canvas using ctx.clearRect(0, 0, width, height).
2. Broadcast a message to the room channel: { type: 'clear' }.
3. When a 'clear' broadcast is received from any user (including self), clear the canvas.
4. Optionally show a brief confirmation toast before clearing (e.g. "Canvas cleared by a user").

The Supabase channel is already set up in the whiteboard page.

Please update src/pages/WhiteboardPage.jsx with the clear canvas implementation.`,
  },
]

function SqlBlock({ sql }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(sql)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 bg-amber-100 border-b border-amber-200">
        <span className="text-xs font-medium text-amber-800">SQL — run in Supabase SQL Editor</span>
        <Button
          size="xs"
          variant="ghost"
          className="gap-1 text-amber-800 hover:bg-amber-200 h-6"
          onClick={handleCopy}
        >
          {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
          {copied ? "Copied!" : "Copy"}
        </Button>
      </div>
      <pre className="p-3 text-xs text-amber-900 whitespace-pre-wrap font-mono leading-relaxed overflow-x-auto">
        {sql}
      </pre>
    </div>
  )
}

function PromptBlock({ prompt }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(prompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="mt-3 rounded-lg border border-indigo-200 bg-indigo-50 overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 bg-indigo-100 border-b border-indigo-200">
        <span className="text-xs font-medium text-indigo-700">Claude Prompt</span>
        <Button
          size="xs"
          variant="ghost"
          className="gap-1 text-indigo-700 hover:bg-indigo-200 h-6"
          onClick={handleCopy}
        >
          {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
          {copied ? "Copied!" : "Copy"}
        </Button>
      </div>
      <pre className="p-3 text-xs text-indigo-900 whitespace-pre-wrap font-mono leading-relaxed overflow-x-auto">
        {prompt}
      </pre>
    </div>
  )
}

function StepCard({ step, isActive, onActivate }) {
  const [showPrompt, setShowPrompt] = useState(false)

  return (
    <div
      id={`step-${step.id}`}
      className={cn(
        "rounded-xl border p-5 transition-all",
        isActive ? "border-indigo-300 bg-white shadow-sm" : "border-gray-200 bg-white hover:border-gray-300"
      )}
    >
      <div className="flex items-start gap-4">
        <div className={cn(
          "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5",
          isActive ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-500"
        )}>
          {step.id}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 text-base">{step.title}</h3>
          <p className="text-sm text-gray-500 mt-1 leading-relaxed">{step.description}</p>

          <div className="flex flex-wrap gap-1.5 mt-3">
            {step.tech.map((t) => (
              <span key={t} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                {t}
              </span>
            ))}
          </div>

          <button
            onClick={() => setShowPrompt((v) => !v)}
            className="mt-4 flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            <Sparkles className="size-4" />
            {showPrompt ? "Hide Prompt" : "✨ Reveal Prompt"}
            {showPrompt ? <ChevronDown className="size-3.5" /> : <ChevronRight className="size-3.5" />}
          </button>

          {showPrompt && <PromptBlock prompt={step.prompt} />}
        </div>
      </div>
    </div>
  )
}

export function RequirementsPage() {
  const [activeStep, setActiveStep] = useState(1)

  const scrollTo = (id) => {
    setActiveStep(id)
    document.getElementById(`step-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Top bar */}
      <div className="h-14 bg-white border-b border-gray-200 flex items-center px-6 shrink-0">
        <Link to="/">
          <Button variant="ghost" size="sm" className="gap-1.5 text-gray-600">
            <ChevronLeft className="size-4" />
            Back to Home
          </Button>
        </Link>
        <div className="h-5 w-px bg-gray-200 mx-3" />
        <h1 className="text-sm font-semibold text-gray-800">CoSketch Workshop — Requirements</h1>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200 flex flex-col shrink-0">
          <div className="px-4 py-4 border-b border-gray-100">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Steps</p>
          </div>
          <nav className="flex-1 overflow-y-auto py-2">
            <button
              onClick={() => {
                setActiveStep(0)
                document.getElementById("step-0")?.scrollIntoView({ behavior: "smooth", block: "start" })
              }}
              className={cn(
                "w-full text-left px-4 py-2.5 flex items-center gap-3 text-sm transition-colors hover:bg-gray-50",
                activeStep === 0 ? "text-amber-700 bg-amber-50 border-r-2 border-amber-500" : "text-gray-600"
              )}
            >
              <span className={cn(
                "w-5 h-5 rounded-full text-xs flex items-center justify-center font-medium shrink-0",
                activeStep === 0 ? "bg-amber-500 text-white" : "bg-amber-100 text-amber-600"
              )}>
                !
              </span>
              <span className="truncate">Setup Database</span>
            </button>

            {STEPS.map((step) => (
              <button
                key={step.id}
                onClick={() => scrollTo(step.id)}
                className={cn(
                  "w-full text-left px-4 py-2.5 flex items-center gap-3 text-sm transition-colors hover:bg-gray-50",
                  activeStep === step.id ? "text-indigo-700 bg-indigo-50 border-r-2 border-indigo-600" : "text-gray-600"
                )}
              >
                <span className={cn(
                  "w-5 h-5 rounded-full text-xs flex items-center justify-center font-medium shrink-0",
                  activeStep === step.id ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-500"
                )}>
                  {step.id}
                </span>
                <span className="truncate">{step.title}</span>
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-gray-100">
            <div className="text-xs text-gray-400 text-center">
              {STEPS.length} features to build
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-2xl mx-auto px-8 py-8">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Workshop Requirements</h2>
              <p className="text-gray-500 mt-2 leading-relaxed">
                Each step below is a feature you'll implement using Claude. Click{" "}
                <span className="inline-flex items-center gap-1 text-indigo-600 font-medium">
                  <Sparkles className="size-3.5" /> Reveal Prompt
                </span>{" "}
                to get a ready-made prompt tailored to the CoSketch tech stack.
              </p>
            </div>

            {/* Prerequisite: DB setup */}
            <div
              id="step-0"
              className="rounded-xl border-2 border-amber-300 bg-amber-50 p-5 mb-8"
            >
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                  <TriangleAlert className="size-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-amber-900 text-base">Before you start — Set Up the Database</h3>
                  <p className="text-sm text-amber-800 mt-1 leading-relaxed">
                    The Supabase tables don't exist yet. Run the SQL below in your Supabase project before attempting any steps.
                    Go to <strong>Supabase Dashboard → SQL Editor → New query</strong>, paste this, and click Run.
                  </p>
                  <SqlBlock sql={DB_SETUP_SQL} />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {STEPS.map((step) => (
                <StepCard
                  key={step.id}
                  step={step}
                  isActive={activeStep === step.id}
                  onActivate={() => setActiveStep(step.id)}
                />
              ))}
            </div>

            <div className="mt-12 p-6 rounded-xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100 text-center">
              <p className="text-sm font-medium text-indigo-800 mb-1">Ready to start building?</p>
              <p className="text-xs text-indigo-600">
                Open Claude, paste a prompt, and implement the feature step by step.
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
