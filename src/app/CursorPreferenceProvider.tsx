import type { ReactNode } from 'react';
import { useSettings } from '@/data/Settings';
import { CursorPreference } from '@/ui/cursorPreference';

export const CursorPreferenceProvider = ({ children }: { children: ReactNode }) => (
  <CursorPreference.Provider value={useSettings().showCursor}>{children}</CursorPreference.Provider>
);
