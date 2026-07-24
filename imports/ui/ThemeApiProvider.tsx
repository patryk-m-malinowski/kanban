import React, { useContext } from 'react';
import { Computer, DarkMode, LightMode } from "@mui/icons-material";
import { createContext, useState, useEffect } from "react";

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

const ThemeContext = createContext<ThemeObject>(null as any);

/**
 * Custom hook which stores the user theme selection (system default/light/dark)
 * and updates the document class name accordingly.
 */
export function useTheme(): ThemeObject {
  return useContext(ThemeContext);
}

/**
 * Context wrapper which provides the Theme API Object, which is used to get and set the theme.
 */
export function ThemeApiProvider({ children }: { children: React.ReactNode }) {
  let systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" as "dark" | "light";
  let [userChoice, setUserChoice] = useState<ThemeId>(window.localStorage.getItem("pomidor.theme") as ThemeId || "system");

  let activeTheme = userChoice == "system" ? systemTheme : userChoice;
  const darkClassName = "com-patrykmalinowski-avocado-dark-theme";

  useEffect(() => {
    window.localStorage.setItem("pomidor.theme", userChoice);
  }, [userChoice]);

  useEffect(() => {
    document.body.classList.remove(darkClassName);
    if (activeTheme == "dark") {
      document.body.classList.add(darkClassName);
    }
  }, [activeTheme]);

  let themeObj = { userChoice, setUserChoice, activeTheme };
  return <ThemeContext.Provider value={themeObj}>
    {children}
  </ThemeContext.Provider>;
}