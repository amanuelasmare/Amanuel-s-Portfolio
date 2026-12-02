import { StrictMode, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import SkipLink from './components/SkipLink';
import { LanguageProvider } from './i18n';
import { RecruiterModeProvider } from './preferences';
import './styles/global.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element #root was not found in the document.');
}

const root = createRoot(rootElement);

function shell(content: ReactNode) {
  return (
    <StrictMode>
      <LanguageProvider>
        <RecruiterModeProvider>
          <SkipLink />
          {content}
        </RecruiterModeProvider>
      </LanguageProvider>
    </StrictMode>
  );
}

// The showcase is a dynamic import behind a compile-time constant, so it is
// removed entirely from the production bundle.
if (import.meta.env.DEV) {
  void import('./dev/DevShowcase').then(({ default: DevShowcase }) => {
    root.render(shell(<DevShowcase />));
  });
} else {
  root.render(shell(<App />));
}
