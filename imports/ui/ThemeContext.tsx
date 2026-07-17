import React from 'react';
import { Computer, DarkMode, LightMode } from "@mui/icons-material";
import { createContext, useState } from "react";

/**
 * The options that the user can select.
 */
export const THEMES = {
  system: {
    title: "System Default",
    icon: Computer
  },
  light: {
    title: "Light",
    icon: LightMode
  },
  dark: {
    title: "Dark",
    icon: DarkMode
  }
};

export type ThemeId = keyof typeof THEMES;

export interface ThemeObject {
  /**
   * What the user has selected (system default, light, dark)
   */
  userChoice: ThemeId,
  /**
   * Changes the user choice
   */
  setUserChoice: (id: ThemeId) => void,
  /**
   * The final, active theme. Can only be light/dark. If user has selected system default, it will be what the system default is.
   */
  activeTheme: ThemeId
}

export const ThemeContext = createContext<ThemeObject>(null as any);

/**
 * Custom hook which stores the user them selection (system default/light/dark)
 * and updates the document class name accordingly.
 */
function useTheme(): ThemeObject {
  let systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" as "dark" | "light";
  let [userChoice, setUserChoice] = useState<ThemeId>("system");

  let activeTheme = userChoice == "system" ? systemTheme : userChoice;
  let darkClassName = "com-patrykmalinowski-avocado-dark-theme";

  document.body.classList.remove(darkClassName);
  if (activeTheme == "dark") {
    document.body.classList.add(darkClassName);
  }

  return { userChoice, setUserChoice, activeTheme };
}

/**
 * Context wrapper which provides the Theme Object, which is used to get and set the theme.
 */
export function ThemeContextProvider({ children }: { children: React.ReactNode }) {
  let themeObj = useTheme();
  return <ThemeContext.Provider value={themeObj}>
    {children}
  </ThemeContext.Provider>;
}