import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

const STORAGE_KEY = 'portfolio-recruiter-mode';

interface RecruiterModeContextValue {
  recruiterMode: boolean;
  setRecruiterMode: (enabled: boolean) => void;
  toggleRecruiterMode: () => void;
}

const RecruiterModeContext = createContext<RecruiterModeContextValue | null>(null);

function readStoredMode(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'on';
  } catch {
    return false;
  }
}

export function applyRecruiterMode(enabled: boolean): void {
  const root = document.documentElement;
  if (enabled) {
    root.dataset.recruiter = 'true';
  } else {
    delete root.dataset.recruiter;
  }
}

export function RecruiterModeProvider({ children }: { children: ReactNode }) {
  const [recruiterMode, setEnabled] = useState<boolean>(readStoredMode);

  useEffect(() => {
    applyRecruiterMode(recruiterMode);
  }, [recruiterMode]);

  const setRecruiterMode = useCallback((enabled: boolean) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off');
    } catch {
      // Blocked storage: the choice still applies for this visit.
    }
    setEnabled(enabled);
  }, []);

  const toggleRecruiterMode = useCallback(() => {
    setRecruiterMode(!recruiterMode);
  }, [recruiterMode, setRecruiterMode]);

  const value = useMemo(
    () => ({ recruiterMode, setRecruiterMode, toggleRecruiterMode }),
    [recruiterMode, setRecruiterMode, toggleRecruiterMode],
  );

  return <RecruiterModeContext.Provider value={value}>{children}</RecruiterModeContext.Provider>;
}

export function useRecruiterMode(): RecruiterModeContextValue {
  const context = useContext(RecruiterModeContext);
  if (!context) {
    throw new Error('useRecruiterMode must be used inside RecruiterModeProvider.');
  }
  return context;
}
