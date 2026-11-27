import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type TwinTab = 'chat' | 'fit';
export type CommandMode = 'commands' | 'terminal';

interface PortfolioUXContextValue {
  isCommandOpen: boolean;
  commandMode: CommandMode;
  openCommandPalette: (mode?: CommandMode) => void;
  closeCommandPalette: () => void;
  isXRayMode: boolean;
  toggleXRayMode: () => void;
  isTwinOpen: boolean;
  twinTab: TwinTab;
  openTwin: (tab?: TwinTab) => void;
  closeTwin: () => void;
  isShowcaseOpen: boolean;
  setShowcaseOpen: (open: boolean) => void;
  isResumeOpen: boolean;
  openResume: () => void;
  closeResume: () => void;
}

const PortfolioUXContext = createContext<PortfolioUXContextValue | null>(null);

export const PortfolioUXProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [commandMode, setCommandMode] = useState<CommandMode>('commands');
  const [isXRayMode, setIsXRayMode] = useState(false);
  const [isTwinOpen, setIsTwinOpen] = useState(false);
  const [twinTab, setTwinTab] = useState<TwinTab>('chat');
  const [isShowcaseOpen, setShowcaseOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const openCommandPalette = useCallback((mode: CommandMode = 'commands') => {
    setCommandMode(mode);
    setIsTwinOpen(false);
    setIsCommandOpen(true);
  }, []);

  const closeCommandPalette = useCallback(() => {
    setIsCommandOpen(false);
  }, []);

  const toggleXRayMode = useCallback(() => {
    setIsXRayMode((prev) => !prev);
  }, []);

  const openTwin = useCallback((tab: TwinTab = 'chat') => {
    setTwinTab(tab);
    setIsCommandOpen(false);
    setIsTwinOpen(true);
  }, []);

  const closeTwin = useCallback(() => {
    setIsTwinOpen(false);
  }, []);

  const openResume = useCallback(() => {
    setIsCommandOpen(false);
    setIsTwinOpen(false);
    setIsResumeOpen(true);
  }, []);

  const closeResume = useCallback(() => {
    setIsResumeOpen(false);
  }, []);

  // Global keyboard shortcuts: Cmd/Ctrl+K for Command Hub, Shift+X for X-Ray Blueprint
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTypingField =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsTwinOpen(false);
        setCommandMode('commands');
        setIsCommandOpen((prev) => !prev);
        return;
      }

      if (!isTypingField && event.shiftKey && event.key.toLowerCase() === 'x') {
        event.preventDefault();
        setIsXRayMode((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Sync X-Ray mode CSS class on documentElement for global architectural inspection
  useEffect(() => {
    const root = document.documentElement;
    if (isXRayMode) {
      root.classList.add('xray-mode');
    } else {
      root.classList.remove('xray-mode');
    }
    return () => {
      root.classList.remove('xray-mode');
    };
  }, [isXRayMode]);

  return (
    <PortfolioUXContext.Provider
      value={{
        isCommandOpen,
        commandMode,
        openCommandPalette,
        closeCommandPalette,
        isXRayMode,
        toggleXRayMode,
        isTwinOpen,
        twinTab,
        openTwin,
        closeTwin,
        isShowcaseOpen,
        setShowcaseOpen,
        isResumeOpen,
        openResume,
        closeResume,
      }}
    >
      {children}
    </PortfolioUXContext.Provider>
  );
};

export function usePortfolioUX(): PortfolioUXContextValue {
  const ctx = useContext(PortfolioUXContext);
  if (!ctx) {
    throw new Error('usePortfolioUX must be used within PortfolioUXProvider');
  }
  return ctx;
}
