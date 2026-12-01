import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
import { router } from "./Router";
import { RouterProvider } from 'react-router';
import BookProvider from './BookContext';

createRoot(document.getElementById('root')).render(
  <StrictMode>
      
      <BookProvider>
<RouterProvider router={router} />
      </BookProvider>
    
  </StrictMode>
)
