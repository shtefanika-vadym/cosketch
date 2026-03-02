import { createRouter, createRoute, createRootRoute, RouterProvider } from "@tanstack/react-router"
import { HomePage } from "@/pages/home-page.jsx"
import { WhiteboardPage } from "@/pages/whiteboard-page.jsx"
import { RequirementsPage } from "@/pages/requirements-page.jsx"

const rootRoute = createRootRoute()

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
})

const whiteboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/whiteboard",
  component: WhiteboardPage,
})

const requirementsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/requirements",
  component: RequirementsPage,
})

const routeTree = rootRoute.addChildren([homeRoute, whiteboardRoute, requirementsRoute])

const router = createRouter({ routeTree })

export function App() {
  return <RouterProvider router={router} />
}
