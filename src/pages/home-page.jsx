import { Link } from "@tanstack/react-router"
import { Button } from "@/components/ui/button"
import { Plus, LogIn } from "lucide-react"

export function HomePage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center">
      <div className="text-center max-w-2xl mx-auto px-6">
        <div className="mb-6">
          <span className="inline-block bg-indigo-100 text-indigo-700 text-sm font-medium px-3 py-1 rounded-full mb-4">
            Real-time collaborative whiteboard
          </span>
          <h1 className="text-6xl font-bold text-gray-900 mb-4 tracking-tight">
            Co<span className="text-indigo-600">Sketch</span>
          </h1>
          <p className="text-xl text-gray-500 leading-relaxed">
            Draw, brainstorm, and collaborate with your team in real time.
            No sign-up required.
          </p>
        </div>

        <div className="flex gap-4 justify-center mt-10">
          <Button size="lg" className="gap-2 px-8 bg-indigo-600 hover:bg-indigo-700 text-white">
            <Plus className="size-5" />
            Create Room
          </Button>
          <Button size="lg" variant="outline" className="gap-2 px-8">
            <LogIn className="size-5" />
            Join Room
          </Button>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-6 text-sm text-gray-500">
          <div className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">1</div>
            <span>Create or join a room</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600 font-bold">2</div>
            <span>Draw on the canvas</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center text-pink-600 font-bold">3</div>
            <span>See changes in real time</span>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-100">
          <Link to="/requirements" className="text-sm text-indigo-600 hover:text-indigo-800 underline underline-offset-4">
            View workshop requirements →
          </Link>
        </div>
      </div>
    </div>
  )
}
