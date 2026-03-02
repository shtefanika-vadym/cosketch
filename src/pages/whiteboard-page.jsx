import { Link } from "@tanstack/react-router"
import { Button } from "@/components/ui/button"
import { Pencil, Eraser, Palette, Trash2, Users, ChevronLeft, Download, Share2 } from "lucide-react"

export function WhiteboardPage() {
  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Top toolbar */}
      <div className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-3">
          <Link to="/">
            <Button variant="ghost" size="sm" className="gap-1.5 text-gray-600">
              <ChevronLeft className="size-4" />
              Back
            </Button>
          </Link>
          <div className="h-5 w-px bg-gray-200" />
          <span className="text-sm font-medium text-gray-800">Room: <span className="text-indigo-600 font-mono">abc-123</span></span>
        </div>

        {/* Drawing tools */}
        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
          <Button variant="ghost" size="icon-sm" className="rounded-md bg-white shadow-sm text-indigo-600" title="Pencil">
            <Pencil className="size-4" />
          </Button>
          <Button variant="ghost" size="icon-sm" className="rounded-md text-gray-600 hover:bg-white" title="Eraser">
            <Eraser className="size-4" />
          </Button>
          <Button variant="ghost" size="icon-sm" className="rounded-md text-gray-600 hover:bg-white" title="Color">
            <Palette className="size-4" />
          </Button>
          <div className="h-5 w-px bg-gray-300 mx-1" />
          <Button variant="ghost" size="icon-sm" className="rounded-md text-gray-600 hover:bg-white hover:text-red-500" title="Clear canvas">
            <Trash2 className="size-4" />
          </Button>
        </div>

        <div className="flex items-center gap-2">
          {/* Active users pill */}
          <div className="flex items-center gap-1.5 bg-green-50 text-green-700 border border-green-200 rounded-full px-3 py-1 text-xs font-medium">
            <Users className="size-3.5" />
            <span>1 online</span>
          </div>
          <Button variant="ghost" size="icon-sm" className="text-gray-500" title="Share">
            <Share2 className="size-4" />
          </Button>
          <Button variant="ghost" size="icon-sm" className="text-gray-500" title="Download">
            <Download className="size-4" />
          </Button>
        </div>
      </div>

      {/* Canvas area */}
      <div className="flex-1 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Grid background */}
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage: `
                linear-gradient(to right, #e5e7eb 1px, transparent 1px),
                linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)
              `,
              backgroundSize: "40px 40px",
            }}
          />

          {/* Placeholder hint */}
          <div className="relative text-center pointer-events-none select-none">
            <div className="w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center mx-auto mb-4">
              <Pencil className="size-8 text-indigo-400" />
            </div>
            <p className="text-gray-400 text-sm font-medium">Canvas goes here</p>
            <p className="text-gray-300 text-xs mt-1">Drawing will be synced in real time</p>
          </div>
        </div>

        {/* Stroke width indicator (bottom left) */}
        <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-white rounded-lg shadow-sm border border-gray-200 px-3 py-2">
          <span className="text-xs text-gray-500">Stroke</span>
          <div className="flex items-center gap-1">
            {[2, 4, 6].map((w) => (
              <button
                key={w}
                className={`w-6 h-6 rounded flex items-center justify-center hover:bg-gray-100 ${w === 4 ? "bg-indigo-100" : ""}`}
              >
                <div
                  className={`rounded-full bg-gray-700 ${w === 4 ? "bg-indigo-600" : ""}`}
                  style={{ width: w * 1.5, height: w * 1.5 }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Color swatches (bottom center) */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-white rounded-lg shadow-sm border border-gray-200 px-3 py-2">
          {["#1e1e1e", "#ef4444", "#f97316", "#eab308", "#22c55e", "#3b82f6", "#8b5cf6"].map((color) => (
            <button
              key={color}
              className={`w-5 h-5 rounded-full border-2 transition-transform hover:scale-110 ${color === "#1e1e1e" ? "border-gray-400 scale-110" : "border-transparent"}`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
