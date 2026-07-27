import { createElement, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, createRoutesFromElements, Outlet, Route, RouterProvider } from 'react-router-dom'
import React from 'react'
import App from './App'






createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
