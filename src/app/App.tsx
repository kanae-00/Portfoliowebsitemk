import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router';
import IndexPage from '@/app/pages/Index';
import ProjectDetailPage from '@/app/pages/ProjectDetail';

const router = createBrowserRouter([
  {
    path: "/",
    element: <IndexPage />,
  },
  {
    path: "/project/:id",
    element: <ProjectDetailPage />,
  },
]);

export default function App() {
  // Main App Component - Rebuild Trigger v1
  return <RouterProvider router={router} />;
}
