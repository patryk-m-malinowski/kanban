import React from "react";
import { ClickAwayListener, Popper } from "@mui/material";
import { useRef, useState } from "react";
import { THEMES, useTheme, type ThemeId } from '../ThemeApiProvider';
import { SelectableMenu } from '/imports/ui/util/SelectableMenu';

export function ThemeSelector() {
  let buttonRef = useRef(null);
  let [open, setOpen] = useState(false);
  let { userChoice, setUserChoice, activeTheme } = useTheme();

  function onChangeSelection(id: string) {
    setOpen(false);
    setUserChoice(id as ThemeId);
  }

  let currentTheme = THEMES[activeTheme];

  return <div className='flex items-center justify-center' ref={buttonRef}>
    <div onClick={() => setOpen(true)}>
      <currentTheme.icon />
    </div>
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