import { ProtectedRoute } from "@/components/ProtectedRoute";
import { ToastProvider } from "@/components/Toast";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const WelcomePage = lazy(() => import("@/pages/WelcomePage"));
const DashboardPage = lazy(() => import("@/pages/DashboardPage"));
const CelebratePage = lazy(() => import("@/pages/CelebratePage"));
const StickersPage = lazy(() => import("@/pages/StickersPage"));

function PageLoader() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-4">
      <Skeleton className="h-8 w-64" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
    </div>
  );
}

const rootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <ToastProvider />
    </>
  ),
});

const welcomeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/welcome",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <WelcomePage />
    </Suspense>
  ),
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ProtectedRoute>
        <DashboardPage />
      </ProtectedRoute>
    </Suspense>
  ),
});

const celebrateRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/celebrate/$token",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <CelebratePage />
    </Suspense>
  ),
});

const stickersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/stickers/$birthdayId",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ProtectedRoute>
        <StickersPage />
      </ProtectedRoute>
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  welcomeRoute,
  dashboardRoute,
  celebrateRoute,
  stickersRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
