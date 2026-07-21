import React from 'react';
import { createContext, useContext, useReducer } from "react";

const HeaderContext = createContext<HeaderData>(null as any);
const HeaderDispatchContext = createContext<(x: Partial<HeaderData>) => void>(null as any);

export interface HeaderData {
  menuElem?: HTMLDivElement,
  headerRightElem?: HTMLDivElement
}

function reducer(state: HeaderData, change: Partial<HeaderData>) {
  return { ...state, ...change };
}

export function HeaderApiProvider({ children }: { children: React.ReactNode }) {
  let [value, dispatch] = useReducer(reducer, {});
  return <HeaderContext.Provider value={value}>
    <HeaderDispatchContext.Provider value={dispatch}>
      {children}
    </HeaderDispatchContext.Provider>
  </HeaderContext.Provider>
}

export function useHeaderApi() {
  return useContext(HeaderContext);
}

export function useHeaderApiDispatch() {
  return useContext(HeaderDispatchContext);
}