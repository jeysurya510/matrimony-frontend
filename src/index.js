import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // Make sure this import exists
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* ✅ Make sure BrowserRouter wraps the App */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);