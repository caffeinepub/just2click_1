import { RouterProvider, createRouter, createRoute, createRootRoute, Outlet } from '@tanstack/react-router';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import EmployerRegistration from './pages/EmployerRegistration';
import WorkerRegistration from './pages/WorkerRegistration';
import EmployerDashboard from './pages/EmployerDashboard';
import WorkerDashboard from './pages/WorkerDashboard';

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: Login,
});

const employerRegistrationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/employer/register',
  component: EmployerRegistration,
});

const workerRegistrationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/worker/register',
  component: WorkerRegistration,
});

const employerDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/employer/dashboard',
  component: EmployerDashboard,
});

const workerDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/worker/dashboard',
  component: WorkerDashboard,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  employerRegistrationRoute,
  workerRegistrationRoute,
  employerDashboardRoute,
  workerDashboardRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <RouterProvider router={router} />
      <Toaster />
    </ThemeProvider>
  );
}
