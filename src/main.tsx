import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { NavProvider } from '@/nav/NavContext';
import { ProgressProvider } from '@/nav/ProgressContext';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <NavProvider>
      <ProgressProvider>
        <App />
      </ProgressProvider>
    </NavProvider>
  </StrictMode>
);
