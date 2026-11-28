import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/global.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element #root was not found in the document.');
}

const root = createRoot(rootElement);

// The showcase is a dynamic import behind a compile-time constant, so it is
// removed entirely from the production bundle.
if (import.meta.env.DEV) {
  void import('./dev/DevShowcase').then(({ default: DevShowcase }) => {
    root.render(
      <StrictMode>
        <DevShowcase />
      </StrictMode>,
    );
  });
} else {
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
