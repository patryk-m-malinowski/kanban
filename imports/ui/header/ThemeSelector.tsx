import React from 'react';
import { Computer, DarkMode, LightMode, Sunny } from "@mui/icons-material";
import { ClickAwayListener, Popper } from "@mui/material";
import { useRef, useState } from "react";
import { SelectableMenu } from '/imports/ui/util/SelectableMenu';

const THEMES = {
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

type ThemeId = keyof typeof THEMES;

/**
 * Custom hook which stores the user them selection (system default/light/dark)
 * and updates the document class name accordingly.
 */
function useTheme(): [ThemeId, (id: ThemeId) => void] {
  let systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  let [userChoice, setUserChoice] = useState<ThemeId>("system");

  let finalTheme = userChoice == "system" ? systemTheme : userChoice;
  let darkClassName = "com-patrykmalinowski-pomidor-dark-theme";

  document.body.classList.remove(darkClassName);
  if (finalTheme == "dark") {
    document.body.classList.add(darkClassName);
  }

  return [userChoice, setUserChoice];
}


export function ThemeSelector() {
  let buttonRef = useRef(null);
  let [open, setOpen] = useState(false);
  let [theme, setTheme] = useTheme();

  function onChangeSelection(id: string) {
    setOpen(false);
    setTheme(id as ThemeId);
  }

  return <div className='flex items-center justify-center' ref={buttonRef} onClick={() => setOpen(true)}>
    <Sunny />
    <Popper open={open} anchorEl={buttonRef.current} >
      <ClickAwayListener onClickAway={() => setOpen(false)}>
        <div>
          <SelectableMenu selection={theme} onChangeSelection={onChangeSelection}>
            {Object.entries(THEMES).map(([id, Theme]) => {
              return <div data-pomidor-selectable-menu-id={id} key={id} className="flex gap-1">
                <Theme.icon />
                {Theme.title}
              </div>
            })}
          </SelectableMenu>
        </div>
      </ClickAwayListener>
    </Popper>
  </div>
}