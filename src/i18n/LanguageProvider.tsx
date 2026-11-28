import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import am from '../locales/am.json';
import en from '../locales/en.json';
import { playViewTransition } from '../utils/viewTransition';

export type Language = 'en' | 'am';
type Dictionary = Record<string, string>;
type TranslationVariables = Record<string, string | number>;
type Translate = (key: string, variables?: TranslationVariables) => string | null;

const dictionaries: Record<Language, Dictionary> = { en, am };
const STORAGE_KEY = 'portfolio-language';

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Translate;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function isLanguage(value: unknown): value is Language {
  return value === 'en' || value === 'am';
}

function storedLanguage(): Language | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isLanguage(stored) ? stored : null;
  } catch {
    return null;
  }
}

function initialLanguage(): Language {
  return storedLanguage() ?? (window.navigator.language.toLowerCase().startsWith('am') ? 'am' : 'en');
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(initialLanguage);

  const t = useCallback<Translate>(
    (key, variables) => {
      const value = dictionaries[language][key];
      if (typeof value !== 'string') {
        return null;
      }
      if (!variables) {
        return value;
      }
      return value.replace(/\{(\w+)\}/g, (match, name: string) =>
        Object.prototype.hasOwnProperty.call(variables, name) ? String(variables[name]) : match,
      );
    },
    [language],
  );

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t('meta.title') ?? document.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute('content', t('meta.description') ?? '');
    }
  }, [language, t]);

  const setLanguage = useCallback((next: Language) => {
    playViewTransition();
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Blocked storage: the choice still applies for this visit.
    }
    setLanguageState(next);
  }, []);

  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useTranslation(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useTranslation must be used inside LanguageProvider.');
  }
  return context;
}
