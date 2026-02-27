import { useState } from 'react'
import './App.css'
import {Route,RouterProvider,createBrowserRouter,createRoutesFromElements} from "react-router-dom";
import Dashboard from "./pages/Dashboard";
function App() {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Dashboard />} />
    ),
    {
      basename:"/CLASSPROJECT1"
    }
  );
  return (
    <>
    <RouterProvider router={router} />
    </>
  )
}

export default App
