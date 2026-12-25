import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'truncgil-uxigl/styles';
import '@presentation/styles/tokens.css';
import '@presentation/styles/shell.css';
import '@presentation/styles/overview.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
