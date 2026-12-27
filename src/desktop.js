import { createContext, useContext } from 'react';

export const Desktop = createContext(null);
export const useDesktop = () => useContext(Desktop);
