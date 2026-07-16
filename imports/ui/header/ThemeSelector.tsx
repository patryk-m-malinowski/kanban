import React, { useContext } from 'react';
import { ClickAwayListener, Popper } from "@mui/material";
import { useRef, useState } from "react";
import { SelectableMenu } from '/imports/ui/util/SelectableMenu';
import { ThemeContext, THEMES, type ThemeId } from '/imports/ui/ThemeContext';

export function ThemeSelector() {
  let buttonRef = useRef(null);
  let [open, setOpen] = useState(false);
  let { userChoice, setUserChoice, activeTheme } = useContext(ThemeContext);

  function onChangeSelection(id: string) {
    setOpen(false);
    setUserChoice(id as ThemeId);
  }

  let currentTheme = THEMES[activeTheme];

  return <div className='flex items-center justify-center' ref={buttonRef} onClick={() => setOpen(true)}>
    <currentTheme.icon />
    <Popper open={open} anchorEl={buttonRef.current} >
      <ClickAwayListener onClickAway={() => setOpen(false)}>
        <div>
          <SelectableMenu selection={userChoice} onChangeSelection={onChangeSelection}>
            {Object.entries(THEMES).map(([id, theme]) => {
              return <div data-pomidor-selectable-menu-id={id} key={id} className="flex gap-1">
                <theme.icon />
                {theme.title}
              </div>
            })}
          </SelectableMenu>
        </div>
      </ClickAwayListener>
    </Popper>
  </div>
}