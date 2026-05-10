import React, { createContext, useContext } from 'react';
import type { Dispatch, SetStateAction } from 'react';

export type ShellTab = 'map' | 'quiz' | 'steps' | 'profile' | 'settings' | 'admin';

type ShellNavContextValue = {
  tab: ShellTab;
  setTab: Dispatch<SetStateAction<ShellTab>>;
};

const ShellNavContext = createContext<ShellNavContextValue | undefined>(undefined);

export function ShellNavProvider({ value, children }: { value: ShellNavContextValue; children: React.ReactNode }) {
  return <ShellNavContext.Provider value={value}>{children}</ShellNavContext.Provider>;
}

export function useShellNav() {
  const ctx = useContext(ShellNavContext);
  if (!ctx) throw new Error('useShellNav must be used within a ShellNavProvider');
  return ctx;
}
