import { createContext } from 'react';

/** Whether the drawn pointer is on. The app provides the visitor's choice; ui/ only reads it. */
export const CursorPreference = createContext(true);
