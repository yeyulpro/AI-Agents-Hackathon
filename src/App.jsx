import React from 'react'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from './components/Home';
import TeddyBearTrackingForm from './components/TeddyBearTrackingForm'
import OccurrenceReport from './components/OccurrenceReport';
import ShiftChange from './components/ShiftChange'
import Checklist from './components/Checklist'
function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "/teddy-form",
      element: <TeddyBearTrackingForm />,
    },
    {
      path: "/occur-form",
      element: <OccurrenceReport />,
    },
    {
      path: "/shift-form",
      element: <ShiftChange/>,
    },
    {
      path: "/checklist",
      element: <Checklist/>,
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App
