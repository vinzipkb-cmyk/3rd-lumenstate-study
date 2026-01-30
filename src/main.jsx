import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { TimeThemeProvider } from './contexts/TimeThemeContext';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TimeThemeProvider>
      <App />
    </TimeThemeProvider>
  </StrictMode>,
);
