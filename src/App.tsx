import { lazy, Suspense, type ComponentType } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { ThemeProvider } from './hooks/useTheme';
import { Layout } from './components/Layout';
import Home from './pages/Home';

// Inner pages load on demand to keep the first visit fast.
const page = (load: () => Promise<{ default: ComponentType }>) => {
  const Page = lazy(load);
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <Page />
    </Suspense>
  );
};

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/services', element: page(() => import('./pages/Services')) },
      { path: '/work', element: page(() => import('./pages/Work')) },
      { path: '/work/:slug', element: page(() => import('./pages/ProjectDetail')) },
      { path: '/about', element: page(() => import('./pages/About')) },
      { path: '/contact', element: page(() => import('./pages/Contact')) },
      { path: '*', element: page(() => import('./pages/NotFound')) },
    ],
  },
]);

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <RouterProvider router={router} />
      </MotionConfig>
    </ThemeProvider>
  );
}
